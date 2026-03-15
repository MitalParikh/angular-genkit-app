import { Routes } from '@angular/router';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { HomePageComponent } from './home-page/home-page.component';
import { ErrorComponent } from './error/error.component';

export const routes: Routes  = [
    { path: '', loadComponent: () => import('./home-page/home-page.component').then(m => m.HomePageComponent), pathMatch: 'full' },
    { path: 'about', loadComponent: () => import('./about/about.component').then(m => m.AboutComponent) },
    { path: 'error', component: ErrorComponent, pathMatch: 'full' },
    { path: '**', redirectTo: 'about', pathMatch: 'full' },
];
