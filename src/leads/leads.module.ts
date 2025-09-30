import { Module } from '@nestjs/common';
import { LeadsService } from '@leads/leads.service';
import { LeadsController } from '@leads/leads.controller';
import { TenantModule } from '@app/common/context/tenant.module';

@Module({
  imports: [TenantModule],
  controllers: [LeadsController],
  providers: [LeadsService],
})
export class LeadsModule { }
