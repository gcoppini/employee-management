import { Component } from '@angular/core';
import { AuthService } from '../../Services/AuthService';
import { Router, RouterModule } from '@angular/router';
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
    RouterModule,
    MatCardContent,
    MatCardTitle,
    MatCard,
    MatOption,
    MatSelect,
    MatGridTile,
    MatDatepicker,
    MatDatepickerToggle,
    MatDatepickerInput,
    MatGridList
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  
  registerForm = new FormGroup({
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
    private authService: AuthService,
  ) { }


  submit() {
    if (!this.registerForm.valid) {
      return;
    }

    this.register();
   }

  register() {
    this.authService.createUser(this.registerForm.value).subscribe({
      next: () => {
        this.router.navigate(['../employee'])
      }, 
      error: error => {
        alert(error.error.message)
      }});
  }
}
