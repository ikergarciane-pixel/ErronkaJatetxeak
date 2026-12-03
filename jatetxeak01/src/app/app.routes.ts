import { Routes } from '@angular/router';

import { JatetxeZerrenda } from './pages/jatetxe-zerrenda/jatetxe-zerrenda';
import { JatetxeXehetasuna } from './pages/jatetxe-xehetasuna/jatetxe-xehetasuna';

export const routes: Routes = [
  {
    path: '',
    component: JatetxeZerrenda,
    title: 'Jatetxeen zerrenda'
  },
  {
    path: 'xehetasuna/:id',
    component: JatetxeXehetasuna,
    title: 'Jatetxearen xehetasunak'
  }
];