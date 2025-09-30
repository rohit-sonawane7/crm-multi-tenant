import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { LeadsService } from '@leads/leads.service';
import { LeadMapper } from '@leads/mappers/lead.mapper';
import { LeadResponseDto } from '@leads/dto/lead-response.dto';

@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) { }

  @Get('board/:tenantId/:stageId')
  async getBoard(@Param('stageId') stageId: string): Promise<LeadResponseDto[]> {
    const leads = await this.leadsService.getLeadsByStage(stageId);
    return leads.map((l) => LeadMapper.toResponse(l));
  }

  @Get(':tenantId/:leadId')
  async getLead(@Param('leadId') leadId: string): Promise<LeadResponseDto> {
    const lead = await this.leadsService.getLead(leadId);
    if (!lead) throw new NotFoundException(`Lead ${leadId} not found`);
    return LeadMapper.toResponse(lead);
  }
}
