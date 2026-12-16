import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal, viewChildren,
} from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { IconComponent } from '../shared/icon.component';
import { EXPERIENCE } from '../data/portfolio.data';

/**
 * Experience as a timeline of start years over a swipeable deck of role cards.
 *
 * Paging works like iOS: the deck follows the finger 1:1, settles on Apple's ease-out curve,
 * a flick is enough to change role, and the first and last cards rubber-band. Roles can also be
 * changed with the years, the arrow buttons, the arrow keys on the years, a two-finger trackpad
 * swipe or a mouse drag. Without JavaScript the cards are simply stacked.
 */
@Component({
  selector: 'app-experience',
  imports: [RevealDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experience" class="section">
      <div class="container">
        <div class="section-head" reveal>
          <div>
            <span class="eyebrow"><span class="idx">02</span> Experience</span>
            <h2>Six years of <span class="serif">shipping.</span></h2>
          </div>
          <p>From health-tech and fintech in Bangalore to utility-billing SaaS in Indiana: production systems, measurable outcomes.</p>
        </div>

        <div class="xp" reveal [class.is-dragging]="dragging()" [style.--dur]="dur() + 's'">
          <div class="controls">
            <div class="timeline">
              <span class="rail" aria-hidden="true" [style.left.%]="inset" [style.right.%]="inset"></span>
              <span class="fill" aria-hidden="true" [style.left.%]="inset" [style.width.%]="fill()"></span>
              <div class="tabs" role="tablist" aria-label="Roles, newest first" (keydown)="onTabKey($event)">
                @for (job of jobs; track job.period; let i = $index) {
                  <button #tab type="button" role="tab" class="tab" [id]="'xp-tab-' + i"
                          [class.on]="i === active()" [class.reached]="i <= active()"
                          [attr.aria-selected]="i === sel()" [attr.aria-controls]="'xp-panel-' + i"
                          [attr.aria-label]="job.year + ', ' + job.role + ', ' + job.company"
                          [tabIndex]="i === sel() ? 0 : -1" (click)="go(i)">
                    <span class="year">{{ job.year }}</span>
                    <span class="dot"></span>
                  </button>
                }
              </div>
            </div>

            <div class="arrows">
              <button type="button" class="arrow" aria-label="Newer role" [attr.aria-disabled]="sel() === 0"
                      (click)="go(sel() - 1)"><app-icon name="chevron-left" [size]="18" /></button>
              <button type="button" class="arrow" aria-label="Earlier role" [attr.aria-disabled]="sel() === last"
                      (click)="go(sel() + 1)"><app-icon name="chevron-right" [size]="18" /></button>
            </div>
          </div>

          <div class="viewport" [class.animate-h]="animateHeight()" [style.height]="viewportHeight()"
               (pointerdown)="onDown($event)" (pointermove)="onMove($event)" (pointerup)="onUp()"
               (pointercancel)="onUp()" (pointerleave)="onUp()" (lostpointercapture)="onLostCapture($event)"
               (wheel)="onWheel($event)">
            <div class="track" [style.--sel]="sel()" [style.--dx]="dx() + 'px'">
              @for (job of jobs; track job.period; let i = $index) {
                <article #slide class="slide" role="tabpanel" [id]="'xp-panel-' + i" [attr.aria-labelledby]="'xp-tab-' + i"
                         [style.--p]="nearness()[i]"
                         [attr.aria-hidden]="enhanced() && i !== sel() ? 'true' : null"
                         [attr.inert]="enhanced() && i !== sel() ? '' : null">
                  <div class="side">
                    <div class="intro">
                      <span class="period">
                        {{ job.period }}
                        @if (job.current) { <span class="now">Now</span> }
                      </span>
                      <h3 class="role">{{ job.role }}</h3>
                      <span class="company">{{ job.company }} · {{ job.location }}</span>
                    </div>
                    <div class="metrics">
                      @for (m of job.metrics; track m.label) {
                        <div class="metric"><b>{{ m.value }}</b><span>{{ m.label }}</span></div>
                      }
                    </div>
                  </div>
                  <div class="main">
                    <ul class="points">
                      @for (h of job.highlights; track $index) { <li>{{ h }}</li> }
                    </ul>
                    <div class="stack">
                      @for (s of job.stack; track s) { <span class="tag">{{ s }}</span> }
                    </div>
                  </div>
                </article>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .section-head {
      margin-bottom: 40px;
      @media (max-width: 699px) { margin-bottom: 28px; p { display: none; } }
    }

    .xp {
      --spring: cubic-bezier(.32, .72, 0, 1);
      --muted: color-mix(in srgb, var(--text-2) 55%, var(--text-3));
    }

    /* ---------- Timeline of start years + arrows ---------- */
    .controls {
      display: flex; flex-wrap: wrap; align-items: flex-start; gap: 14px 24px;
      @media (min-width: 700px) { flex-wrap: nowrap; }
    }
    .timeline {
      --year-lh: 16px; --tgap: 8px; --dot: 14px;
      position: relative; flex: 1 1 100%; min-width: 0;
      @media (min-width: 700px) { flex-basis: 0; --year-lh: 18px; --tgap: 9px; }
      @media (min-width: 1100px) { --tgap: 10px; --dot: 16px; }
    }
    .rail, .fill {
      position: absolute; height: 2px; border-radius: 2px;
      top: calc(var(--year-lh) + var(--tgap) + var(--dot) / 2 - 1px);
    }
    .rail { background: var(--border-strong); }
    .fill { background: var(--accent); transition: width var(--dur) var(--spring); }
    .tabs { position: relative; display: flex; }
    .tab {
      flex: 1; min-width: 0; min-height: 44px; padding: 0 2px 8px; border: 0; background: none;
      display: flex; flex-direction: column; align-items: center; gap: var(--tgap);
    }
    .year {
      font-family: var(--font-mono); font-size: 12px; line-height: var(--year-lh); white-space: nowrap;
      color: var(--muted); transition: color .3s var(--ease);
      @media (min-width: 700px) { font-size: 13px; }
    }
    .tab:hover .year { color: var(--text); }
    .tab.on .year { color: var(--accent); }
    .dot {
      width: var(--dot); height: var(--dot); border-radius: 50%;
      border: 2px solid var(--border-strong); background: var(--bg);
      transition: background .3s var(--ease), border-color .3s var(--ease), box-shadow .3s var(--ease);
    }
    .tab.reached .dot { border-color: var(--accent); }
    .tab.on .dot { background: var(--accent); box-shadow: 0 0 0 6px var(--accent-soft); }

    .arrows { margin-left: auto; display: flex; gap: 8px; @media (min-width: 1100px) { gap: 10px; } }
    .arrow {
      width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--border-strong); background: none;
      display: grid; place-items: center; transition: background .25s var(--ease), opacity .25s var(--ease);
      &:hover:not([aria-disabled='true']) { background: var(--surface-hover); }
      &[aria-disabled='true'] { opacity: .35; cursor: default; }
      @media (min-width: 1100px) { width: 48px; height: 48px; }
    }

    /* ---------- Card deck ---------- */
    .viewport {
      --card: 100%; --gap: 12px; --s0: .94; --o0: .4;
      margin-top: 10px; border-radius: 20px;
      @media (min-width: 700px) { --card: calc(100% - 40px); --gap: 16px; --s0: .96; --o0: .35; margin-top: 20px; border-radius: 24px; }
      @media (min-width: 1100px) { --card: 90%; --gap: 24px; margin-top: 24px; }
    }
    .viewport.animate-h { transition: height var(--dur) var(--spring); }

    /* No JavaScript: a plain stack of cards. */
    .track { display: grid; gap: 16px; }

    :host-context(.js) {
      .viewport { overflow: hidden; overflow: clip; touch-action: pan-y; cursor: grab; }
      .track {
        display: flex; align-items: flex-start; gap: var(--gap); will-change: transform;
        transform: translateX(calc((var(--card) + var(--gap)) * var(--sel, 0) * -1 + var(--dx, 0px)));
        transition: transform var(--dur) var(--spring);
      }
      .slide {
        flex: 0 0 var(--card);
        transform: scale(calc(var(--s0) + (1 - var(--s0)) * var(--p, 1)));
        opacity: calc(var(--o0) + (1 - var(--o0)) * var(--p, 1));
        transition: transform var(--dur) var(--spring), opacity var(--dur) var(--spring);
        @media (min-width: 700px) { transform-origin: left center; }
      }
    }
    .xp.is-dragging {
      .viewport { cursor: grabbing; user-select: none; -webkit-user-select: none; }
      .track, .slide, .fill, .viewport { transition: none; }
    }

    .slide {
      min-width: 0; padding: 20px; border-radius: 20px; background: var(--surface); border: 1px solid var(--border);
      display: flex; flex-direction: column; gap: 16px;
      @media (min-width: 700px) { padding: 28px; border-radius: 24px; gap: 20px; }
      @media (min-width: 1100px) { padding: 36px 40px; display: grid; grid-template-columns: 340px minmax(0, 1fr); gap: 0; }
    }
    .side, .main {
      display: flex; flex-direction: column; gap: 16px;
      @media (min-width: 700px) { gap: 20px; }
    }
    .side { @media (min-width: 1100px) { padding-right: 40px; gap: 24px; } }
    .main { @media (min-width: 1100px) { padding-left: 40px; border-left: 1px solid var(--border); gap: 22px; } }

    .intro { display: flex; flex-direction: column; gap: 3px; @media (min-width: 700px) { gap: 6px; } }
    .period {
      display: flex; align-items: center; gap: 8px;
      font-family: var(--font-mono); font-size: 12px; color: var(--muted);
      @media (min-width: 700px) { font-size: 12.5px; }
      @media (min-width: 1100px) { font-size: 13px; }
    }
    .now {
      padding: 2px 7px; border-radius: 999px; background: var(--accent-soft); color: var(--accent);
      font-size: 10px; letter-spacing: .1em; text-transform: uppercase;
    }
    .role {
      font-size: 22px; line-height: 1.2; font-weight: 600; letter-spacing: -.025em;
      @media (min-width: 700px) { font-size: 26px; line-height: 1.15; letter-spacing: -.03em; }
      @media (min-width: 1100px) { font-size: 30px; }
    }
    .company { font-size: 14px; color: var(--text-2); @media (min-width: 700px) { font-size: 15px; } }

    .metrics { display: flex; gap: 8px; }
    .metric {
      flex: 1; min-width: 0; padding: 10px; border-radius: 12px; background: var(--surface);
      display: flex; flex-direction: column; gap: 2px;
      @media (min-width: 700px) { padding: 12px; }
      b { font-size: 19px; line-height: 1.3; font-weight: 600; letter-spacing: -.02em; color: var(--accent);
          @media (min-width: 700px) { font-size: 21px; } @media (min-width: 1100px) { font-size: 22px; } }
      span { font-size: 11px; line-height: 1.3; color: var(--text-2); @media (min-width: 700px) { font-size: 11.5px; } }
    }

    .points {
      margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px;
      @media (min-width: 700px) { gap: 11px; }
      @media (min-width: 1100px) { gap: 12px; }
      li {
        position: relative; padding-left: 18px; font-size: 14px; line-height: 1.5; color: var(--text-2);
        @media (min-width: 700px) { padding-left: 22px; font-size: 15px; }
        @media (min-width: 1100px) { font-size: 16px; line-height: 1.55; }
      }
      li::before {
        content: ''; position: absolute; left: 0; top: .75em; width: 8px; height: 1px; background: var(--accent);
        @media (min-width: 700px) { width: 10px; }
      }
    }

    .stack { display: flex; flex-wrap: wrap; gap: 6px; }
    .tag {
      font-family: var(--font-mono); font-size: 11px; color: var(--text-2); white-space: nowrap;
      padding: 4px 8px; border-radius: 999px; border: 1px solid var(--border-strong);
      @media (min-width: 1100px) { font-size: 11.5px; padding: 4px 10px; }
    }
  `,
})
export class ExperienceComponent {
  protected readonly jobs = EXPERIENCE;
  protected readonly last = EXPERIENCE.length - 1;
  /** The timeline runs from the centre of the first year to the centre of the last. */
  protected readonly inset = 50 / EXPERIENCE.length;

  /** The role on show, 0 = newest. */
  protected readonly sel = signal(0);
  /** How far the deck has been dragged from `sel`, in px. */
  protected readonly dx = signal(0);
  protected readonly dragging = signal(false);
  /** Length of the current settle animation, in seconds. */
  protected readonly dur = signal(0.5);
  /** True once running in the browser, so the prerendered HTML keeps every role readable. */
  protected readonly enhanced = signal(false);
  protected readonly animateHeight = signal(false);
  private readonly heights = signal<number[]>([]);
  /** Distance from one card to the next, in px. */
  private readonly page = signal(0);

  /** Where the deck is, as a fractional role index (follows the finger while dragging). */
  protected readonly pos = computed(() => {
    const page = this.page();
    const p = page > 0 ? this.sel() - this.dx() / page : this.sel();
    return Math.max(0, Math.min(this.last, p));
  });
  protected readonly active = computed(() => Math.round(this.pos()));
  protected readonly fill = computed(() => this.pos() * (100 / this.jobs.length));
  /** 1 for the card in place, falling to 0 one card away: drives the scale and fade. */
  protected readonly nearness = computed(() => this.jobs.map((_, i) => Math.max(0, 1 - Math.abs(this.pos() - i)).toFixed(3)));
  /** Viewport height follows the card on show, blending between neighbours mid-swipe. */
  protected readonly viewportHeight = computed(() => {
    const h = this.heights();
    if (h.length !== this.jobs.length) return null;
    const p = this.pos(), a = Math.floor(p), b = Math.min(this.last, a + 1);
    return Math.round(h[a] + (h[b] - h[a]) * (p - a)) + 'px';
  });

  private readonly slides = viewChildren<ElementRef<HTMLElement>>('slide');
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  private start: { x: number; y: number } | null = null;
  private horizontal: boolean | null = null;
  private samples: { x: number; t: number }[] = [];
  private wheelSum = 0;
  private wheelLocked = false;
  private wheelQuiet?: ReturnType<typeof setTimeout>;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.enhanced.set(true);
      this.measure();
      // Size the viewport to the first card without animating, then animate from then on.
      requestAnimationFrame(() => requestAnimationFrame(() => this.animateHeight.set(true)));
      document.fonts?.ready.then(() => this.measure());
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(() => this.measure());
      this.slides().forEach((s) => observer.observe(s.nativeElement));
      destroyRef.onDestroy(() => observer.disconnect());
    });
    destroyRef.onDestroy(() => clearTimeout(this.wheelQuiet));
  }

  protected go(next: number, dur?: number): void {
    const target = Math.max(0, Math.min(this.last, next));
    const hops = Math.max(1, Math.abs(target - this.sel()));
    this.dur.set(dur ?? Math.min(0.75, 0.45 + 0.07 * (hops - 1)));
    this.sel.set(target);
    this.dx.set(0);
    this.dragging.set(false);
  }

  /** Arrow keys, Home and End move between years, as in any tab list. */
  protected onTabKey(e: KeyboardEvent): void {
    const keys: Record<string, number> = {
      ArrowRight: this.sel() + 1, ArrowLeft: this.sel() - 1, Home: 0, End: this.last,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    this.go(keys[e.key]);
    this.tabs()[this.sel()]?.nativeElement.focus();
  }

  protected onDown(e: PointerEvent): void {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    this.start = { x: e.clientX, y: e.clientY };
    this.horizontal = null;
    this.samples = [{ x: e.clientX, t: e.timeStamp }];
  }

  protected onMove(e: PointerEvent): void {
    if (!this.start) return;
    const mx = e.clientX - this.start.x;
    const my = e.clientY - this.start.y;
    if (this.horizontal === null) {
      if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
      this.horizontal = Math.abs(mx) > Math.abs(my);
      if (!this.horizontal) { this.start = null; return; } // a vertical scroll: leave it to the page
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } catch {
        // The pointer is already gone; the drag still works without capture.
      }
      window.getSelection?.()?.removeAllRanges();
    }
    this.samples.push({ x: e.clientX, t: e.timeStamp });
    if (this.samples.length > 6) this.samples.shift();

    // Past the first or last card the deck stretches less and less, like iOS.
    const w = this.cardWidth();
    const s = this.sel();
    let d = mx;
    if ((s === 0 && mx > 0) || (s === this.last && mx < 0)) {
      d = Math.sign(mx) * (1 - 1 / ((Math.abs(mx) * 0.55) / w + 1)) * w;
    }
    this.dx.set(d);
    this.dragging.set(true);
  }

  protected onUp(): void {
    if (!this.start) return;
    this.start = null;
    if (!this.dragging()) return;

    const first = this.samples[0];
    const latest = this.samples[this.samples.length - 1];
    const v = latest.t > first.t ? (latest.x - first.x) / (latest.t - first.t) : 0; // px per ms
    const d = this.dx();
    const w = this.cardWidth();
    const threshold = Math.min(w * 0.25, 160);

    let target = this.sel();
    if (d < -threshold || v < -0.35) target += 1;
    else if (d > threshold || v > 0.35) target -= 1;
    target = Math.max(0, Math.min(this.last, target));

    // A flick settles at about the speed it was thrown; a slow drag uses the normal pace.
    const remaining = Math.abs((target - this.sel()) * this.page() + d);
    const dur = Math.abs(v) > 0.35 ? Math.max(0.3, Math.min(0.55, (remaining / Math.abs(v) / 1000) * 2.2)) : 0.5;
    this.go(target, dur);
  }

  /**
   * On touch screens the browser first ties the finger to whatever it landed on (a bullet point,
   * a skill tag). When the deck takes the finger over, that element reports 'lostpointercapture',
   * which bubbles up here; it is a hand-over, not the end of the swipe, so only the deck's own
   * loss of the finger ends the drag.
   */
  protected onLostCapture(e: PointerEvent): void {
    if (e.target === e.currentTarget) this.onUp();
  }

  /** Two-finger trackpad swipe (and Shift + mouse wheel): one role per gesture. */
  protected onWheel(e: WheelEvent): void {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault(); // also stops the browser's swipe-to-go-back
    // Trackpad momentum keeps firing after the swipe; stay locked until it goes quiet.
    clearTimeout(this.wheelQuiet);
    this.wheelQuiet = setTimeout(() => { this.wheelLocked = false; this.wheelSum = 0; }, 180);
    if (this.wheelLocked) return;
    this.wheelSum += e.deltaX;
    if (Math.abs(this.wheelSum) > 40) {
      this.wheelLocked = true;
      this.go(this.sel() + Math.sign(this.wheelSum));
      this.wheelSum = 0;
    }
  }

  private cardWidth(): number {
    return this.slides()[0]?.nativeElement.offsetWidth || this.page() || 1;
  }

  private measure(): void {
    const els = this.slides().map((s) => s.nativeElement);
    const heights = els.map((el) => el.offsetHeight);
    const current = this.heights();
    if (heights.every((h) => h > 0) && heights.some((h, i) => h !== current[i])) this.heights.set(heights);
    if (els.length > 1) this.page.set(els[1].offsetLeft - els[0].offsetLeft);
  }
}
