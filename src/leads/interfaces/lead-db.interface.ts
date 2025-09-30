import { Timestamp } from 'firebase-admin/firestore';
import { Priority } from '../enums/priority.enum';
import { Stage } from '../enums/stage.enums';

export interface LeadDb {
  id: string;
  name: string;
  stage_id: Stage;
  priority: Priority;
  last_activity_at: Timestamp;
  reply_rate: number;
  deal_value: number;
}
