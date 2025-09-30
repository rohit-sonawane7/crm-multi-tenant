import { IsString } from 'class-validator';

export class GetBoardDto {
  @IsString()
  tenantId: string;

  @IsString()
  stageId: string;
}
