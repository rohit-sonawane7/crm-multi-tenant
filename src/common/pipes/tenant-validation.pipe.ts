import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class TenantValidationPipe implements PipeTransform {
  transform(value: any) {
    if (!value.tenantId) {
      throw new BadRequestException('Tenant ID is required');
    }
    return value;
  }
}
