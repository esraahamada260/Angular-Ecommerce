import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpResponse
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor() {}

  // src/app/interceptors/auth.interceptor.ts
intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
  return next.handle(request).pipe(
    tap((event: HttpEvent<any>) => {
      if (event instanceof HttpResponse) {
        
        // هنا التعديل الجوهري: 
        // هنفحص هل الـ URL بتاع الطلب هو بتاع الـ login?
        // (غيري 'users' للكلمة اللي بتستخدميها في الـ API بتاعك للـ login)
        const isLoginRequest = request.url.includes('/users'); 

        if (isLoginRequest && Array.isArray(event.body) && event.body.length > 0) {
          const user = event.body[0];
          
          localStorage.setItem('userId', String(user.id));
          localStorage.setItem('currentUser', JSON.stringify(user));
          localStorage.setItem('userName', user.fullName);
          
          console.log('User saved successfully!');
        }
      }
    })
  );
}
}