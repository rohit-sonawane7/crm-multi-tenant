import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Firestore } from 'firebase-admin/firestore';
import { Priority } from '@leads/enums/priority.enum';
import * as admin from 'firebase-admin';
import { Stage } from './leads/enums/stage.enums';

async function seedTenant(db: Firestore, tenantId: string) {
  const tenantRef = db.collection('tenants').doc(tenantId);

  await tenantRef.set(
    { createdAt: admin.firestore.FieldValue.serverTimestamp() },
    { merge: true },
  );

  const leadsCollection = tenantRef.collection('leads');

  const stages = [Stage.NEW, Stage.QUALIFIED];
  const priorities = [Priority.HIGH, Priority.MEDIUM, Priority.LOW];

  for (let i = 1; i <= 10; i++) {
    const leadId = `lead_${i}`;
    const leadData = {
      id: leadId,
      name: `Lead ${i} (${tenantId})`,
      stage_id: stages[i % 2],
      priority: priorities[i % 3],
      last_activity_at: admin.firestore.Timestamp.fromDate(
        new Date(Date.now() - i * 3600 * 1000),
      ),
      reply_rate: Math.round(Math.random() * 100),
      deal_value: 5000 + i * 100,
    };

    await leadsCollection.doc(leadId).set(leadData);
  }

  console.log(`Seeded ${tenantId}`);
}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const db = app.get(Firestore);

  const tenants = ['tenant_1', 'tenant_2'];
  for (const tenantId of tenants) {
    await seedTenant(db, tenantId);
  }

  console.log('All tenants seeded successfully');
  await app.close();
}

bootstrap().catch((err) => {
  console.error('Error seeding data', err);
  process.exit(1);
});
