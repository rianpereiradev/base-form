import { Routes } from '@angular/router';
import { Base } from './base/base';
import { User } from './auth/user/user';

export const routes: Routes = [
  {
    path: '',
    component: Base,
  },
  {
    path: 'user',
    component: User,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
