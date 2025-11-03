import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App, ThirdClass } from './app/app';
import { Tru } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

bootstrapApplication(Tru, appConfig)
  .catch((err) => console.error(err));

bootstrapApplication(ThirdClass, appConfig)
  .catch((err) => console.error(err));
