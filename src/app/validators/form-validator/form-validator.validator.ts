import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class FormValidator {
  hasNumber(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      return /\d/.test(control.value) ? null : { missingNumber: true };
    };
  }

  hasLetter(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      return /[A-Za-z]/.test(control.value) ? null : { missingLetter: true };
    };
  }

  hasSpecial(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      return /[^A-Za-z\d]/.test(control.value) ? null : { missingSpecial: true };
    };
  }
}
