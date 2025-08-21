import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page.component';

const routes: Routes = [
  { path: '', component: LandingPageComponent },
  { path: 'dashboard', component: LandingPageComponent }, // Placeholder
  { path: 'projects', component: LandingPageComponent }, // Placeholder
  { path: 'reports', component: LandingPageComponent }, // Placeholder
  { path: 'settings', component: LandingPageComponent }, // Placeholder
  { path: 'profile', component: LandingPageComponent }, // Placeholder
  { path: '**', redirectTo: '' } // Wildcard route for 404
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
