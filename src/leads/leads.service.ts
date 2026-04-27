import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { Lead } from '../common/types/page-section.types';
import { CreateLeadDto } from './dto/create-lead.dto';

@Injectable()
export class LeadsService {
  constructor(private readonly databaseService: DatabaseService) {}

  /**
   * Stores a new lead submission and returns the persisted record.
   * The ID is generated using the built-in `crypto.randomUUID()` (Node 14.17+).
   */
  create(createLeadDto: CreateLeadDto): Lead {
    const newLead: Lead = {
      id: crypto.randomUUID(),
      name: createLeadDto.name,
      email: createLeadDto.email,
      message: createLeadDto.message,
      submittedAt: new Date().toISOString(),
    };

    return this.databaseService.addLead(newLead);
  }
}
