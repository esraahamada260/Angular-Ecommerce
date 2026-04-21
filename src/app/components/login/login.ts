import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  loginForm!: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  returnUrl: string = '/home';

  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router,
    private route: ActivatedRoute) {
      this.successMessage =
      this.router.getCurrentNavigation()?.extras.state?.['message'] || '';
    }

  ngOnInit(): void {
    if (localStorage.getItem('userId')) {
      this.router.navigate(['/home']);
    }

    this.returnUrl =
    this.route.snapshot.queryParamMap.get('returnUrl') || '/home';

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }
  
  onSubmit() {
  if (this.loginForm.valid) {
    const { email, password } = this.loginForm.value;

    this.authService.login(email, password).subscribe({
      next: (response) => {
        const user = response.find(u => u.password === password);

        if (user) {
          this.authService.setUserSession(user);
          this.router.navigateByUrl(this.returnUrl);

          this.router.navigateByUrl(this.returnUrl);
        } else {
          this.errorMessage = 'Invalid email or password';
        }
      },
      error: () => {
        this.errorMessage = 'Server error, try again later';
      }
    });
  }
}
}
