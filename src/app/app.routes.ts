import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Projects } from './features/projects/projects';
import { AboutMe } from './features/about-me/about-me';

export const routes: Routes = [

    // default route
    { path: '', component: Home },
    // home route
    { path: 'home', component: Home },

    // projects route
    { path: 'projects', component: Projects },
     // aboutme route
    { path: 'about-me', component: AboutMe }, 
    
    // any routes (wildcard)
    { path: '**', redirectTo: '' }
];