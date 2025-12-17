import { Routes } from '@angular/router';
import {Home} from './home/home';
import {Obituary} from './obituary/obituary';
import {Slideshow} from './slideshow/slideshow';


export const routes: Routes = [
  { path: '', component: Home, title: 'Obituary for Mary Ann Carollo Crocker' },
  { path: 'obituary', component: Obituary, title: 'Obituary for Mary Ann Carollo Crocker' },
  { path: 'slideshow', component: Slideshow, title: 'Celebration of Life for Mary Ann Carollo Crocker' },
  { path: '**', redirectTo: '' },
];
