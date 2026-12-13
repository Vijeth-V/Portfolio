/**
 * Development settings (used by `ng serve`). Swapped in via angular.json fileReplacements.
 */
export const environment = {
  production: false,

  /** Live site address, used for canonical and share-preview URLs. */
  siteUrl: 'https://vijeth-portfolio.netlify.app',

  /**
   * Google Analytics 4 measurement ID, e.g. 'G-ABC123XYZ9'.
   * Kept empty in development so local visits are not counted.
   */
  gaMeasurementId: 'G-FDF0584QDS',

  /**
   * EmailJS browser-side IDs. These ship in the page bundle by design;
   * restrict allowed domains in the EmailJS dashboard (Account > Security).
   */
  emailjs: {
    serviceId: 'service_3jegiaa',
    templateId: 'template_hevd79b',
    publicKey: 'KlJ4CEqCIcI4ZNFri',
  },
};
