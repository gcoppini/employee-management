import { Routes } from '@angular/router';
import { EmployeeComponent } from './Components/employee/employee.component';
import { LoginComponent } from './Components/login/login.component';
import { RegisterComponent } from './Components/register/register.component';
import { EmployeeEditComponent } from './Components/employee-edit/employee-edit.component';
import { ChangePasswordComponent } from './Components/change-password/change-password.component';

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
        path: 'employee/:id', component: EmployeeEditComponent

    },
    {
        path: "change-password", component: ChangePasswordComponent
    },
    { 
        path: '**', redirectTo: 'login' 
    }
];
