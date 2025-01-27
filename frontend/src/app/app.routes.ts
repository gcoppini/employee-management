import { Routes } from '@angular/router';
import { EmployeeComponent } from './Components/employee/employee.component';
import { LoginComponent } from './Components/login/login.component';
import { RegisterComponent } from './Components/register/register.component';

export const routes: Routes = [
    {
        path: "", component: EmployeeComponent
    },
    {
        path: "employee", component: EmployeeComponent
    },
    {
        path: "login", component: LoginComponent
    },
    {
        path: "register", component: RegisterComponent
    },
    {
        path: 'register/:id', component: RegisterComponent

    },
    { 
        path: '**', redirectTo: 'login' 
    }
];
