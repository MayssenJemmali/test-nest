import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { UsineMayssenJemmali } from './usine-mayssen-jemmali.entity';

@Injectable()
export class UsineStatusNomPrenomInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next
      .handle()
      .pipe(
        map((data: UsineMayssenJemmali) => {
          if (data.statut) {
            return data;
          } else {
            return { nom: data.nom };
          }
        }),
      );
  }
}
