import { Injectable, NotFoundException } from '@nestjs/common';
import { Firestore } from 'firebase-admin/firestore';

@Injectable()
export class TenantContext {
    constructor(
        private readonly db: Firestore,
        private readonly tenantId: string,
    ) { }

    leadsCollection() {
        return this.db.collection('tenants').doc(this.tenantId).collection('leads');
    }

    getTenantId() {
        return this.tenantId;
    }

    async validateTenant() {
        const tenantDoc = await this.db.collection('tenants').doc(this.tenantId).get();
        if (!tenantDoc.exists) {
            throw new NotFoundException(`Tenant ${this.tenantId} not found`);
        }
    }
}
