import { Component } from '@angular/core';
import { AuthService } from '../../Services/AuthService';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomValidators } from '../../custom-validator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogActions, MatDialogContent } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { MatOption } from '@angular/material/core';
import { MatSelect } from '@angular/material/select';
import { MatGridList, MatGridTile } from '@angular/material/grid-list';
import { MatDatepicker, MatDatepickerInput, MatDatepickerToggle } from '@angular/material/datepicker';
import { Employee } from '../../Models/Employee';
import { EmployeeService } from '../../Services/employee.service';
import { EnumRoles } from '../../Models/EnumRoles';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    MatButtonModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatDialogActions,
    MatDialogContent,
    CommonModule,
    MatCardContent,
    MatCardTitle,
    MatCard,
    MatOption,
    MatSelect,
    MatGridTile,
    RouterModule,
    MatDatepicker,
    MatDatepickerToggle,
    MatDatepickerInput,
    MatGridList
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  id!: number;
  employee?: Employee | undefined;
  
  registerForm = new FormGroup({
    email: new FormControl("", [Validators.required, Validators.email]),
    userName: new FormControl("", [Validators.required]),
    firstName: new FormControl("", [Validators.required]),
    lastName: new FormControl("", [Validators.required]),
    phone: new FormControl("", [Validators.required]),
    mobile: new FormControl("", [Validators.required]),
    documentNumber: new FormControl("", [Validators.required]),
    dateOfBirth: new FormControl("", [Validators.required]),
    role: new FormControl("", [Validators.required]),
    password: new FormControl("", [Validators.required]),
    passwordConfirm: new FormControl("", [Validators.required])
  },
    // add custom Validators to the form, to make sure that password and passwordConfirm are equal
    { validators: CustomValidators.passwordsMatching }
  )

  constructor(
    private router: Router,
    private authService: AuthService,
    private activeRoute: ActivatedRoute,
    private employeeService: EmployeeService
  ) { }

  ngOnInit() {
    this.activeRoute.params.subscribe(params=>{
         this.id = params['id'];
         if(this.id > 0)
          this.getEmployeeyId(this.id);
    });
   };

  register() {
    if (!this.registerForm.valid) {
      return;
    }
    this.authService.createUser(this.registerForm.value).subscribe({
      next: () => {
        this.router.navigate(['../employee'])
      }, 
      error: error => {
        alert(error.error.message)
      }});
  }

  getEmployeeyId(id: number) {
    this.employeeService.getEmployeeById(id).subscribe({
      next: employee => this.onEmployeeRetrieved(employee)
    })
  }

  onEmployeeRetrieved(employee: Employee): void {
    this.employee = employee;

    this.registerForm.patchValue({
      email: this.employee.email,
      userName: this.employee.username,
      firstName: this.employee.firstName,
      lastName: this.employee.lastName,
      phone: this.employee.phone,
      mobile: this.employee.mobile,
      documentNumber: this.employee.documentNumber,
      //dateOfBirth: this.employee.dateOfBirth,
      role: EnumRoles[this.employee.role],
    });

  }
}
