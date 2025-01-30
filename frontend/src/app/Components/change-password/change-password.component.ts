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
import { AuthService } from '../../Services/AuthService';

@Component({
  selector: 'app-change-password',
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
    MatInputModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss'
})
export class ChangePasswordComponent {


  registerForm = new FormGroup({
    password: new FormControl("", [Validators.required, CustomValidators.passwordsMatching]),
    passwordConfirm: new FormControl("", [Validators.required, CustomValidators.passwordsMatching])
  },
    // add custom Validators to the form, to make sure that password and passwordConfirm are equal
    { validators: CustomValidators.passwordsMatching }
  )

  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  submit(){
    if (!this.registerForm.valid) {
      return;
    }

    this.update();
  }

  update() {
    this.authService.changeUserPassword(this.registerForm.value).subscribe({
      next: () => {
        this.router.navigate(['../employee'])
      }, 
      error: error => {
        alert(error.error.message)
      }});
  }

}
