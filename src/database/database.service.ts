import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { LandingPage, Lead } from '../common/types/page-section.types';
import { seedPages } from './seed';

const LEADS_FILE_PATH = path.join(process.cwd(), 'data', 'leads.json');

/**
 * Central data store for the application.
 *
 * Pages are held in an in-memory Map (keyed by slug) and populated from the
 * seed function on startup — they represent content, not user data.
 *
 * Leads are persisted to `data/leads.json` so they survive server restarts.
 * The file is created automatically if it does not exist. All read/write
 * operations are synchronous for simplicity; in a production system this would
 * be replaced by an async database client.
 *
 * This service is the single I/O boundary for storage. Swapping the
 * persistence layer (e.g. to TypeORM/Prisma) only requires changes here.
 */
@Injectable()
export class DatabaseService implements OnModuleInit {
  private readonly logger = new Logger(DatabaseService.name);
  private readonly pages: Map<string, LandingPage> = new Map();
  private leads: Lead[] = [];

  onModuleInit(): void {
    this.loadLeads();
    this.seedPageContent();
  }

  // ---------------------------------------------------------------------------
  // Initialisation
  // ---------------------------------------------------------------------------

  private seedPageContent(): void {
    const pages = seedPages();
    for (const page of pages) {
      this.pages.set(page.slug, page);
    }
    this.logger.log(`Seeded ${this.pages.size} page(s) into memory`);
  }

  private loadLeads(): void {
    const directory = path.dirname(LEADS_FILE_PATH);

    if (!fs.existsSync(directory)) {
      fs.mkdirSync(directory, { recursive: true });
    }

    if (!fs.existsSync(LEADS_FILE_PATH)) {
      fs.writeFileSync(LEADS_FILE_PATH, JSON.stringify([], null, 2), 'utf-8');
      this.logger.log('Created empty leads.json storage file');
      return;
    }

    try {
      const rawContent = fs.readFileSync(LEADS_FILE_PATH, 'utf-8');
      this.leads = JSON.parse(rawContent) as Lead[];
      this.logger.log(`Loaded ${this.leads.length} lead(s) from leads.json`);
    } catch {
      this.logger.warn(
        'Could not parse leads.json — starting with empty lead list',
      );
      this.leads = [];
    }
  }

  private persistLeads(): void {
    fs.writeFileSync(
      LEADS_FILE_PATH,
      JSON.stringify(this.leads, null, 2),
      'utf-8',
    );
  }

  // ---------------------------------------------------------------------------
  // Pages
  // ---------------------------------------------------------------------------

  findPageBySlug(slug: string): LandingPage | undefined {
    return this.pages.get(slug);
  }

  // ---------------------------------------------------------------------------
  // Leads
  // ---------------------------------------------------------------------------

  getAllLeads(): Lead[] {
    return [...this.leads];
  }

  addLead(lead: Lead): Lead {
    this.leads.push(lead);
    this.persistLeads();
    return lead;
  }
}
