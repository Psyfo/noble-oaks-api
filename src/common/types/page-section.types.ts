/**
 * Core content model for the NobleOak Partners landing page system.
 *
 * The model uses a discriminated union on the `type` field so that new section
 * types can be added by extending the union without touching existing modules.
 * Each section carries an `order` field that the frontend uses to sort sections
 * into the correct display sequence.
 */

// ---------------------------------------------------------------------------
// Section base
// ---------------------------------------------------------------------------

export interface BaseSection {
  id: string;
  /** Discriminant — uniquely identifies the section variant. */
  type: string;
  /** 1-based display order; frontend sorts on this field. */
  order: number;
}

// ---------------------------------------------------------------------------
// Hero section
// ---------------------------------------------------------------------------

export interface HeroSection extends BaseSection {
  type: 'hero';
  headline: string;
  subheading: string;
}

// ---------------------------------------------------------------------------
// Service list section
// ---------------------------------------------------------------------------

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface ServiceListSection extends BaseSection {
  type: 'service-list';
  title: string;
  items: ServiceItem[];
}

// ---------------------------------------------------------------------------
// CTA section
// ---------------------------------------------------------------------------

export interface CtaSection extends BaseSection {
  type: 'cta';
  text: string;
  buttonLabel: string;
  /** URL or in-page anchor, e.g. "#contact" */
  buttonUrl: string;
}

// ---------------------------------------------------------------------------
// Lead form section
// ---------------------------------------------------------------------------

export interface LeadFormSection extends BaseSection {
  type: 'lead-form';
  title: string;
  description?: string;
}

// ---------------------------------------------------------------------------
// Union type — add new section interfaces here to extend the model
// ---------------------------------------------------------------------------

export type PageSection =
  | HeroSection
  | ServiceListSection
  | CtaSection
  | LeadFormSection;

// ---------------------------------------------------------------------------
// Landing page
// ---------------------------------------------------------------------------

export interface LandingPage {
  id: string;
  slug: string;
  title: string;
  sections: PageSection[];
}

// ---------------------------------------------------------------------------
// Lead (form submission)
// ---------------------------------------------------------------------------

export interface Lead {
  id: string;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
}
