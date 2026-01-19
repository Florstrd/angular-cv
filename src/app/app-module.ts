import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule, routes } from './app-routing-module';
import { App } from './app';
import { AboutMe } from './about-me/about-me';
import { Skills } from './skills/skills';
import { Experience } from './experience/experience';
import { provideRouter } from '@angular/router';

@NgModule({
  declarations: [
    App,
    AboutMe,
    Skills,
    Experience
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ],
  bootstrap: [App]
})
export class AppModule { }
