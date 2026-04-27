import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { LandingPage } from '../common/types/page-section.types';

@Injectable()
export class PagesService {
  constructor(private readonly databaseService: DatabaseService) {}

  findBySlug(slug: string): LandingPage {
    const page = this.databaseService.findPageBySlug(slug);

    if (!page) {
      throw new NotFoundException(`Page with slug "${slug}" was not found`);
    }

    return page;
  }
}
