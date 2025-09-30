import { IsString } from 'class-validator';

export class GetLeadDto {
  @IsString()
  tenantId: string;

  @IsString()
  leadId: string;
}
