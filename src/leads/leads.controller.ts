import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { CreateLeadDto } from './dto/create-lead.dto';

@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  /**
   * POST /leads
   *
   * Validates and stores a lead form submission.
   * Returns 201 with the stored lead ID and submission timestamp on success.
   * Returns 400 with field-level validation messages on invalid input.
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createLeadDto: CreateLeadDto): {
    id: string;
    submittedAt: string;
  } {
    const lead = this.leadsService.create(createLeadDto);
    return { id: lead.id, submittedAt: lead.submittedAt };
  }
}
