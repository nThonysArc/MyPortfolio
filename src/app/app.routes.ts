import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Projects } from './features/projects/projects';

export const routes: Routes = [

    // default route
    { path: '', component: Home },

    // projects route
    { path: 'projects', component: Projects }, 
    
    // any routes (wildcard)
    { path: '**', redirectTo: '' }
];