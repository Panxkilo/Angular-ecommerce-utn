import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core'; // <-- Sin el "Experimental"
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(), // <-- Así, limpito
    provideRouter(routes),
    provideHttpClient()
  ]
};