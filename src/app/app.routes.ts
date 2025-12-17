import { Routes } from '@angular/router';
import {Home} from './home/home';
import {Obituary} from './obituary/obituary';
import {Slideshow} from './slideshow/slideshow';


export const routes: Routes = [
  { path: '', component: Home, title: 'Home' },
  { path: 'obituary', component: Obituary, title: 'Obituary' },
  { path: 'slideshow', component: Slideshow, title: 'Slideshow' },
  { path: '**', redirectTo: '' },
];
