import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { FormValidator } from '../validators/form-validator/form-validator.validator';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-base',
  imports: [ReactiveFormsModule, MatIcon],
  templateUrl: './base.html',
  styleUrl: './base.css',
})
export class Base {
  private formValidator = new FormValidator();

  hide = signal(true);
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      this.formValidator.hasNumber(),
      this.formValidator.hasLetter(),
      this.formValidator.hasSpecial(),
    ]),
  });

  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }

    console.log(this.loginForm.value);
  }
}
