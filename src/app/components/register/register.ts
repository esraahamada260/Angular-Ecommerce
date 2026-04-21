import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit{
  registerForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    // بناء الفورم وتطبيق الـ Validator على الـ Group كله
    this.registerForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  // Custom Cross-field Validator للتأكد إن الباسورد متطابق
  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    
    // لو مش متطابقين، بنرجع إيرور اسمه mustMatch
    return password === confirmPassword ? null : { mustMatch: true };
  }

  onSubmit() {
    if (this.registerForm.valid) {
      // تجهيز الداتا للإرسال
      const formValues = this.registerForm.value;
      const newUser = {
        fullName: formValues.fullName,
        email: formValues.email,
        password: formValues.password,
        role: 'user' // مطلوب في الديكومنتيشن
      };

      this.authService.register(newUser).subscribe({
        next: () => {
          this.router.navigate(['/login'], { state: { message: 'Account created! Please log in' } });
        },
        error: (err) => {
          console.error('Registration failed', err);
        }
      });
    }
  }
}
