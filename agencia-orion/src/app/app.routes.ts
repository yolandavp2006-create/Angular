import { Routes } from '@angular/router';
import { Planetas } from './planetas/planetas';
import { DetallePlaneta } from './detalle-planeta/detalle-planeta';
import { Embarque } from './embarque/embarque';
import { AgujeroNegro } from './agujero-negro/agujero-negro';

export const routes: Routes = [
  { path: '', component: Planetas },
  { path: 'planeta/:id', component: DetallePlaneta },
  { path: 'embarque', component: Embarque },
  { path: '**', component: AgujeroNegro },
];
