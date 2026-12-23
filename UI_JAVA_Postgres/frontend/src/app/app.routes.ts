import { Routes } from '@angular/router';
import { RegistrationComponent } from './components/registration/registration.component';
import { LoginComponent } from './components/login/login.component';
import { UsersComponent } from './components/users/users.component';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'registration',
        pathMatch:'full',
    },
    {
        path:'registration',
        component: RegistrationComponent

    },
    {
        path:'login',
        component: LoginComponent
    },
    {
        path:'users',
        component:UsersComponent
    }
];
