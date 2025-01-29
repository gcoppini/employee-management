import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatOption, MatSelect } from '@angular/material/select';
import { CustomValidators } from '../../custom-validator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepicker, MatDatepickerInput, MatDatepickerToggle } from '@angular/material/datepicker';
import { EmployeeService } from '../../Services/employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../../Models/Employee';
import { EnumRoles } from '../../Models/EnumRoles';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';


@Component({
  selector: 'app-employee-edit',
  standalone: true,
  imports: [
            CommonModule,
            ReactiveFormsModule,
            MatFormFieldModule,
            MatOption,
            MatDatepicker,
            MatDatepickerToggle,
            MatDatepickerInput,
            MatSelect,
            MatCard,
            MatCardContent,
            MatCardTitle,
            MatInputModule
          ],
  templateUrl: './employee-edit.component.html',
  styleUrl: './employee-edit.component.scss'
})
export class EmployeeEditComponent {

  id!: number;
  employee?: Employee | undefined;
  selected: EnumRoles = EnumRoles.Employee;

  public registerForm = new FormGroup({
    email: new FormControl("", [Validators.required, Validators.email]),
    userName: new FormControl("", [Validators.required]),
    firstName: new FormControl("", [Validators.required]),
    lastName: new FormControl("", [Validators.required]),
    phone: new FormControl("", [Validators.required]),
    documentNumber: new FormControl("", [Validators.required]),
    dateOfBirth: new FormControl("", [Validators.required]),
    role: new FormControl("", [Validators.required]),
    password: new FormControl("", [Validators.required]),
    passwordConfirm: new FormControl("", [Validators.required, CustomValidators.passwordsMatching]),
    id: new FormControl(""),
    userid: new FormControl("")
  },
    // add custom Validators to the form, to make sure that password and passwordConfirm are equal
    { validators: CustomValidators.passwordsMatching }
  )

  constructor(
    private router: Router,
    private activeRoute: ActivatedRoute,
    private employeeService: EmployeeService
  ) { }

  ngOnInit() {
    this.activeRoute.params.subscribe(params=>{
         this.id = params['id'];
         if(this.id > 0)
          {
            this.getEmployeeById(this.id);
         }
    });
   };

  submit() {
    if (!this.registerForm.valid) {
      return;
    }

    if(this.id > 0){
      this.update();
    } 
   }

   update() {
    this.employeeService.updateEmployee(this.registerForm.value).subscribe({
      next: () => {
        this.router.navigate(['../employee'])
      }, 
      error: error => {
        alert(error.error.message)
      }});
  }

  getEmployeeById(id: number) {
    this.employeeService.getEmployeeById(id).subscribe({
      next: employee => this.onEmployeeRetrieved(employee)
    })
  }

  onEmployeeRetrieved(employee: Employee): void {
    this.employee = employee;

    this.registerForm.patchValue({
      email: this.employee.email,
      userName: this.employee.userName,
      firstName: this.employee.firstName,
      lastName: this.employee.lastName,
      phone: this.employee.phoneNumber,
      documentNumber: this.employee.documentNumber,
      dateOfBirth: this.employee.dateOfBirth.toString(),
      role: EnumRoles[this.employee.role],
      id: this.id.toString(),
      userid: this.employee.userId,
    });
    
    this.selected = this.employee.role;
  }
  
}
