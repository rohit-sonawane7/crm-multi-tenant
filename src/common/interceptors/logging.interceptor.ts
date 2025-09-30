import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const req = context.switchToHttp().getRequest();
        const tenantId = req.params?.tenantId || req.query?.tenantId;
        const { method, url } = req;

        const now = Date.now();
        return next.handle().pipe(
            tap(() => {
                const duration = Date.now() - now;
                console.log(
                    `[${method}] ${url} | tenant=${tenantId} | ${duration}ms`,
                );
            }),
        );
    }
}
