import { Routes } from '@angular/router';
import { User } from './Screens/user/user';
import { Header } from './Screens/header/header';



export const routes: Routes = [
    { path: '', component: User },
     { path: 'user', component: User },
     { path: 'head', component: Header },
      
];
