import { Component, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { FormValidator } from '../validators/form-validator/form-validator.validator';
import { MatIcon } from '@angular/material/icon';
import { Login } from '../auth/login/login';
import { Router } from '@angular/router';

@Component({
  selector: 'app-base',
  imports: [ReactiveFormsModule, MatIcon, Login],
  templateUrl: './base.html',
  styleUrl: './base.css',
})
export class Base implements OnInit {
  user: any;
  private formValidator = new FormValidator();

  constructor(private router: Router) {}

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

  ngOnInit(): void {
    this.user = JSON.parse(localStorage.getItem('user') || '{}');

    if (this.user?.email) {
      this.router.navigate(['/user'], {});
    }
  }
}
