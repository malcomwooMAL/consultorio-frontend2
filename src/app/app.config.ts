/**
 * @file app.config.ts
 * @description Arquivo central de configuração para a aplicação Angular.
 * É aqui que registramos os 'providers' globais, como o HttpClient,
 * que são necessários para o funcionamento da aplicação.
 */

import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    // provideHttpClient() torna o serviço HttpClient disponível para
    // injeção de dependência em toda a aplicação.
    provideHttpClient()
  ]
};

