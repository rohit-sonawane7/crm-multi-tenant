import { LeadDb } from '@leads/interfaces/lead-db.interface';
import { LeadResponseDto } from '@leads/dto/lead-response.dto';
import { Priority } from '../enums/priority.enum';
import { Stage } from '../enums/stage.enums';

export class LeadMapper {
    static toResponse(dbLead: LeadDb): LeadResponseDto {
        const dto = new LeadResponseDto();
        dto.id = dbLead.id;
        dto.name = dbLead.name;
        dto.stageId = Stage[dbLead.stage_id.toUpperCase()];
        dto.priority = Priority[dbLead.priority.toUpperCase()];
        dto.lastActivityAt = dbLead.last_activity_at.toDate().toISOString();
        dto.replyRate = dbLead.reply_rate;
        dto.dealValue = dbLead.deal_value;
        return dto;
    }
}
