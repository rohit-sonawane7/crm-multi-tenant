import { Injectable, NestMiddleware, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        const tenantId = req.params.tenantId || req.query.tenantId;
        if (!tenantId) {
            throw new BadRequestException('tenantId is required in path or query');
        }
        (req as any).tenantId = tenantId;
        next();
    }
}
