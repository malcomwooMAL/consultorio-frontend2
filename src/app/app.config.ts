/**
 * @file app.config.ts
 * @description Arquivo central de configuração para a aplicação Angular.
 * É aqui que registramos os 'providers' globais, como o HttpClient,
 * que são necessários para o funcionamento da aplicação.
 */

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // provideHttpClient() torna o serviço HttpClient disponível para
    // injeção de dependência em toda a aplicação.
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
