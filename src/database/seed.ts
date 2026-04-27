import { LandingPage } from '../common/types/page-section.types';

/**
 * Returns the seed data for the NobleOak Partners landing pages.
 *
 * Pages are code-seeded (they represent content, not user data) so they are
 * always coherent on startup. The `DatabaseService` calls this on module init
 * and loads the results into its in-memory pages Map.
 *
 * To add new pages: append to the array returned here.
 */
export function seedPages(): LandingPage[] {
  const homePage: LandingPage = {
    id: 'page-home-001',
    slug: 'home',
    title: 'NobleOak Partners',
    sections: [
      {
        id: 'section-hero-001',
        type: 'hero',
        order: 1,
        headline: 'Preserving and Growing Generational Wealth',
        subheading:
          'NobleOak Partners provides bespoke wealth management, tax planning, and succession advisory for high-net-worth individuals and family offices.',
      },
      {
        id: 'section-services-001',
        type: 'service-list',
        order: 2,
        title: 'Our Services',
        items: [
          {
            id: 'service-001',
            title: 'Wealth Management',
            description:
              'Tailored investment strategies designed to preserve and grow your wealth across market cycles.',
          },
          {
            id: 'service-002',
            title: 'Tax Planning',
            description:
              'Proactive tax structuring that minimises liability while keeping you fully compliant.',
          },
          {
            id: 'service-003',
            title: 'Succession Advisory',
            description:
              'Careful, considered planning to ensure your legacy passes seamlessly to the next generation.',
          },
          {
            id: 'service-004',
            title: 'Family Office Services',
            description:
              'Comprehensive support for family offices — from governance frameworks to consolidated reporting.',
          },
        ],
      },
      {
        id: 'section-cta-001',
        type: 'cta',
        order: 3,
        text: 'Your financial future deserves expert attention. Begin with a confidential consultation.',
        buttonLabel: 'Request a Consultation',
        buttonUrl: '#contact',
      },
      {
        id: 'section-lead-form-001',
        type: 'lead-form',
        order: 4,
        title: 'Get in Touch',
        description:
          'Complete the form below and a senior adviser will be in touch within one business day.',
      },
    ],
  };

  return [homePage];
}
