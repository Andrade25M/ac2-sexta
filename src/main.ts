import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

console.log('[DEBUG] main.ts executing - iniciando bootstrapApplication');

bootstrapApplication(App, appConfig)
  .then(() => console.log('[DEBUG] bootstrapApplication resolved'))
  .catch((err) => console.error('[ERROR] bootstrapApplication failed', err));
