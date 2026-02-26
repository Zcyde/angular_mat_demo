import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core'; // Added inject here
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar'; // 1. Added this

@Component({
  selector: 'app-register',
  imports: [
    DatePipe, MatButtonModule, MatCheckboxModule, MatNativeDateModule, 
    MatDatepickerModule, MatFormFieldModule, MatInputModule, MatRadioModule, 
    MatSliderModule, CommonModule, ReactiveFormsModule, FormsModule, 
    MatCardModule, MatSnackBarModule, MatIconModule // 2. Added this to imports array
  ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  // 3. Inject the Snackbar service
  private snackBar = inject(MatSnackBar);

  userName: string = '';
  email: string = '';
  password: string = '';
  gender: string = '';
  birthDate!: Date;
  address: string = '';
  angularSkillLevel: number = 5;
  submitted = false;
  minSkillLevel = 1;
  maxSkillLevel = 10;

  formdata: FormGroup = new FormGroup({
    userName: new FormControl(''),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
    gender: new FormControl('', [Validators.required]),
    birthDate: new FormControl(null, [Validators.required]),
    address: new FormControl(''),
    angularSkillLevel: new FormControl(5)
  });

  onClickSubmit(data: {
    userName: string;
    email: string;
    password: string;
    gender: string;
    address: string;
    birthDate: Date;
    angularSkillLevel: number;
  }) {
    this.submitted = true;
    this.userName = data.userName;
    this.email = data.email;
    this.password = data.password;
    this.gender = data.gender;
    this.address = data.address;
    this.angularSkillLevel = data.angularSkillLevel;
    this.birthDate = data.birthDate;

    if (this.formdata.valid) {
      // 4. Trigger the snackbar on success
      this.snackBar.open('Registration Successful!', 'Close', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'center'
      });
      console.log("Form Submitted!", this.formdata.value)
    } else {
      // Trigger snackbar on failure
      this.snackBar.open('Please fill out the form correctly.', 'OK', {
        duration: 3000
      });
      console.log("Form is not valid!");
    }
  }
}