import { Routes } from '@angular/router';
import { StaticBar } from './components/static-bar/static-bar';
import { DynamicBar } from './components/dynamic-bar/dynamic-bar';

export const routes: Routes = [
    { path: '', redirectTo: 'static-bar', pathMatch: 'full' },
    { path: 'static-bar', component: StaticBar },
    { path: 'dynamic-bar', component: DynamicBar },
    { path: '**', redirectTo: 'static-bar' }
];
