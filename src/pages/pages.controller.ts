import { Controller, Get, Param } from '@nestjs/common';
import { PagesService } from './pages.service';
import type { LandingPage } from '../common/types/page-section.types';

@Controller('pages')
export class PagesController {
  constructor(private readonly pagesService: PagesService) {}

  /**
   * GET /pages/:slug
   *
   * Returns the full landing page including its ordered sections.
   * Responds with 404 if the slug does not match a known page.
   */
  @Get(':slug')
  getPage(@Param('slug') slug: string): LandingPage {
    return this.pagesService.findBySlug(slug);
  }
}
