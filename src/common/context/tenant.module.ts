import { Global, Module, Scope, BadRequestException, NotFoundException } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { Firestore } from 'firebase-admin/firestore';
import { TenantContext } from '@common/firestore/tenant-context';

@Global()
@Module({
    providers: [
        {
            provide: TenantContext,
            scope: Scope.REQUEST,
            inject: [Firestore, REQUEST],
            useFactory: async (db: Firestore, req: any) => {
                const tenantId = req.params?.tenantId || req.query?.tenantId;
                if (!tenantId) throw new BadRequestException('tenantId is required');

                const tenantDoc = await db.collection('tenants').doc(tenantId).get();
                if (!tenantDoc.exists) {
                    throw new NotFoundException(`Tenant ${tenantId} not found`);
                }

                return new TenantContext(db, tenantId);
            },
        },
    ],
    exports: [TenantContext],
})
export class TenantModule { }
