import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

import { provideRouter, withInMemoryScrolling, withComponentInputBinding  } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),

    provideRouter( routes, withComponentInputBinding(), ),
    provideClientHydration()
  ]
};

export const  config = mergeApplicationConfig(appConfig, serverConfig);
