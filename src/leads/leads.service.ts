import { Injectable } from '@nestjs/common';
import { TenantContext } from '@common/firestore/tenant-context';
import { LeadDb } from '@leads/interfaces/lead-db.interface';

@Injectable()
export class LeadsService {
  constructor(private readonly tenantContext: TenantContext) { }

  async getLeadsByStage(stageId: string): Promise<LeadDb[]> {
    const leads = await this.tenantContext
      .leadsCollection()
      .where('stage_id', '==', stageId)
      .get();

    return leads.docs.map((d) => d.data() as LeadDb);
  }

  async getLead(leadId: string): Promise<LeadDb | null> {
    const doc = await this.tenantContext.leadsCollection().doc(leadId).get();
    return doc.exists ? (doc.data() as LeadDb) : null;
  }
}
