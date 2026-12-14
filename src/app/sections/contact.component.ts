import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RevealDirective } from '../shared/reveal.directive';
import { IconComponent } from '../shared/icon.component';
import { PROFILE } from '../data/portfolio.data';
import { environment } from '../../environments/environment';
import { AnalyticsService } from '../shared/analytics.service';

type SendState = 'idle' | 'sending' | 'sent' | 'error' | 'limited';

/** One message per visitor per minute (enforced by the EmailJS SDK in the browser). */
const THROTTLE_MS = 60_000;
/** Real people take longer than this to fill in the form; bots usually don't. */
const MIN_FILL_MS = 3_000;
/** Strips invisible control characters (keeps normal newlines and tabs) and trims. */
const clean = (v: string) => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();

@Component({
  selector: 'app-contact',
  imports: [RevealDirective, IconComponent, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="section">
      <div class="container">
        <div class="panel" reveal>
          <div class="glow"></div>

          <div class="intro">
            <span class="eyebrow"><span class="idx">05</span> Contact</span>
            <h2>Have a role or a project in mind? <span class="serif">Let’s talk.</span></h2>
            <p class="sub">I’m open to software engineering roles across .NET, Angular and the full stack. I usually reply within a day.</p>

            <div class="mail-row">
              <a class="mail" [href]="'mailto:' + profile.email">{{ profile.email }}</a>
              <button type="button" class="copy" (click)="copy()" [attr.aria-label]="copied() ? 'Email copied' : 'Copy email address'">
                <app-icon [name]="copied() ? 'check' : 'copy'" [size]="16" />
                {{ copied() ? 'Copied' : 'Copy' }}
              </button>
            </div>

            <div class="links">
              <a class="btn" [href]="profile.linkedIn" target="_blank" rel="noopener"><app-icon name="linkedin" [size]="16" /> LinkedIn</a>
              <a class="btn" [href]="profile.github" target="_blank" rel="noopener"><app-icon name="github" [size]="16" /> GitHub</a>
              <a class="btn resume-link" [href]="profile.resume" rel="noopener" (click)="trackResume()"><app-icon name="download" [size]="16" /> Resume</a>
            </div>
          </div>

          <form class="form" [formGroup]="form" (ngSubmit)="send()" novalidate>
            @if (state() === 'sent') {
              <div class="done" role="status">
                <span class="tick"><app-icon name="check" [size]="22" /></span>
                <h3>Message sent</h3>
                <p>Thanks for reaching out. I’ll get back to you soon.</p>
                <button type="button" class="btn" (click)="state.set('idle')">Send another</button>
              </div>
            } @else {
              <div class="field">
                <label for="cf-name">Name</label>
                <input id="cf-name" type="text" formControlName="name" maxlength="100" autocomplete="name"
                       placeholder="Jane Doe" [attr.aria-invalid]="invalid('name')" />
                @if (invalid('name')) { <span class="err">Please enter your name.</span> }
              </div>

              <div class="field">
                <label for="cf-email">Email</label>
                <input id="cf-email" type="email" formControlName="email" maxlength="100" autocomplete="email"
                       placeholder="jane@company.com" [attr.aria-invalid]="invalid('email')" />
                @if (invalid('email')) { <span class="err">Please enter a valid email.</span> }
              </div>

              <div class="field">
                <label for="cf-message">Message</label>
                <textarea id="cf-message" formControlName="message" rows="5" maxlength="1000"
                          placeholder="Tell me about the role or project…" [attr.aria-invalid]="invalid('message')"></textarea>
                <div class="row">
                  @if (invalid('message')) { <span class="err">Please write a short message.</span> } @else { <span></span> }
                  <span class="count">{{ form.controls.message.value.length }}/1000</span>
                </div>
              </div>

              <!-- Honeypot: hidden from people, bots tend to fill it in -->
              <input class="hp" type="text" formControlName="company" tabindex="-1" autocomplete="off" aria-hidden="true" />

              @if (state() === 'limited') {
                <p class="err banner" role="alert">
                  You just sent a message. Please wait a minute before sending another.
                </p>
              }
              @if (state() === 'error') {
                <p class="err banner" role="alert">
                  Couldn’t send your message. Please try again, or email me at {{ profile.email }}.
                </p>
              }

              <button class="btn primary submit" type="submit" [disabled]="state() === 'sending'">
                @if (state() === 'sending') { <span class="spinner"></span> Sending… }
                @else { <app-icon name="mail" [size]="16" /> Send message }
              </button>
            }
          </form>
        </div>
      </div>
    </section>
  `,
  styles: `
    .panel {
      position: relative; overflow: hidden; padding: clamp(28px, 5vw, 64px);
      border-radius: 32px; border: 1px solid var(--border); background: var(--bg-raised);
      display: grid; grid-template-columns: 1.15fr 1fr; gap: clamp(32px, 5vw, 64px); align-items: start;
    }
    .glow {
      position: absolute; width: 640px; height: 640px; left: -240px; bottom: -360px; border-radius: 50%;
      background: var(--glow-1); filter: blur(80px); pointer-events: none;
    }
    .intro, .form { position: relative; }
    h2 {
      margin: 18px 0; max-width: 16ch;
      font-size: clamp(34px, 4.6vw, 64px); line-height: 1; letter-spacing: -.045em; font-weight: 600;
    }
    h2 .serif { color: var(--accent); }
    .sub { color: var(--text-2); font-size: 17px; max-width: 46ch; }
    .mail-row { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin: 36px 0 24px; }
    .mail {
      font-size: clamp(20px, 2.4vw, 30px); letter-spacing: -.03em; font-weight: 500;
      background-image: linear-gradient(var(--accent), var(--accent)); background-size: 0% 2px;
      background-repeat: no-repeat; background-position: 0 100%; transition: background-size .5s var(--ease);
      word-break: break-all;
    }
    .mail:hover { background-size: 100% 2px; }
    .copy {
      display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 999px;
      border: 1px solid var(--border); background: var(--surface); font-size: 13px; color: var(--text-2);
    }
    .copy:hover { color: var(--text); }
    .links { display: flex; gap: 10px; flex-wrap: wrap; }

    .form {
      padding: 28px; border-radius: 24px; border: 1px solid var(--border); background: var(--surface);
      display: flex; flex-direction: column; gap: 18px;
    }
    .field { display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 13px; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: .08em; color: var(--text-3); }
    input, textarea {
      width: 100%; font: inherit; font-size: 15px; color: var(--text);
      background: var(--bg); border: 1px solid var(--border); border-radius: 12px; padding: 13px 14px;
      transition: border-color .2s, box-shadow .2s; resize: vertical;
    }
    input::placeholder, textarea::placeholder { color: var(--text-3); }
    input:focus, textarea:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 4px var(--accent-soft); }
    [aria-invalid='true'] { border-color: #ef4444; }
    .row { display: flex; justify-content: space-between; gap: 12px; }
    .count { font-family: var(--font-mono); font-size: 12px; color: var(--text-3); }
    .err { font-size: 13px; color: #f87171; }
    .banner { padding: 12px 14px; border-radius: 12px; background: rgba(239, 68, 68, .08); border: 1px solid rgba(239, 68, 68, .25); }
    .hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
    .submit { justify-content: center; width: 100%; }
    .submit:disabled { opacity: .7; cursor: progress; transform: none; }
    .spinner {
      width: 16px; height: 16px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent;
      animation: spin .8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .done { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 24px 0; }
    .tick { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: var(--accent); color: var(--accent-ink); margin-bottom: 8px; }
    .done h3 { font-size: 24px; letter-spacing: -.02em; }
    .done p { color: var(--text-2); margin-bottom: 12px; }

    @media (max-width: 900px) {
      .panel { grid-template-columns: 1fr; }
      .form { padding: 20px; }
    }
  `,
})
export class ContactComponent {
  protected readonly profile = PROFILE;
  private readonly analytics = inject(AnalyticsService);
  protected readonly copied = signal(false);
  protected readonly state = signal<SendState>('idle');
  private readonly shownAt = Date.now();

  protected trackResume(): void {
    this.analytics.event('file_download', { file_name: 'resume', link_location: 'contact' });
  }

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(1000)]],
    company: [''],
  });

  protected invalid(name: 'name' | 'email' | 'message'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  async send(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    if (raw.company || Date.now() - this.shownAt < MIN_FILL_MS) {
      // Honeypot filled or submitted inhumanly fast: almost certainly a bot. Pretend it worked.
      this.state.set('sent');
      return;
    }
    const [name, email, message] = [clean(raw.name), clean(raw.email), clean(raw.message)];

    const { serviceId, templateId, publicKey } = environment.emailjs;
    this.state.set('sending');
    try {
      // Template variables match the old portfolio's EmailJS template: name, email, message.
      // Loaded on demand so EmailJS isn't part of the first page load.
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(serviceId, templateId, { name, email, message }, {
        publicKey,
        limitRate: { id: 'portfolio-contact', throttle: THROTTLE_MS },
      });
      this.form.reset();
      this.state.set('sent');
      this.analytics.event('generate_lead', { method: 'contact_form' });
    } catch (err) {
      // EmailJS rejects with { status, text }; text explains why (e.g. Gmail grant expired, quota, domain block).
      const { status, text } = (err ?? {}) as { status?: number; text?: string };
      if (status === 429) {
        this.state.set('limited');
        return;
      }
      console.error(`EmailJS send failed (${status ?? 'network'}): ${text ?? err}`);
      this.state.set('error');
    }
  }

  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      window.location.href = `mailto:${this.profile.email}`;
    }
  }
}
