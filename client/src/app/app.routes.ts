import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ServicePageComponent } from './service-page.component';
import { PrivacyPolicyComponent } from './privacy-policy.component';

export const routes: Routes = [
  { path: '', component: AppComponent },
  { path: 'ac-repair-coimbatore', component: ServicePageComponent, data: { service: 'ac' } },
  { path: 'refrigerator-repair-coimbatore', component: ServicePageComponent, data: { service: 'refrigerator' } },
  { path: 'washing-machine-repair-coimbatore', component: ServicePageComponent, data: { service: 'washing-machine' } },
  { path: 'microwave-oven-repair-coimbatore', component: ServicePageComponent, data: { service: 'microwave' } },
  { path: 'privacy-policy', component: PrivacyPolicyComponent },
  { path: '**', redirectTo: '' }
];
