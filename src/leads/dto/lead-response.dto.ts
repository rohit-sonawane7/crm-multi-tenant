import { IsNumber, IsString } from 'class-validator';
import { Priority } from '../enums/priority.enum';
import { Stage } from '../enums/stage.enums';

export class LeadResponseDto {
    @IsString()
    id: string;

    @IsString()
    name: string;

    @IsString()
    stageId: Stage;   

    @IsString()
    priority: Priority;

    @IsString()
    lastActivityAt: string;

    @IsNumber()
    replyRate: number;

    @IsNumber()
    dealValue: number;
}
