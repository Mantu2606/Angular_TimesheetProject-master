import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../navbar/navbar.component';
import { LoginService } from '../Services/login.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [NavbarComponent, RouterModule, CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  providers: [LoginService]
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private auth: LoginService, private route: Router) { }

  onLogin(form: any) {
  if (!form.valid) {
    form.control.markAllAsTouched(); // triggers validation messages
    return;
  }

  this.auth.login(this.email, this.password).subscribe({
    next: (res) => {
      this.auth.saveUser(res);
      const role = this.auth.getUserRole();
      if (role === 'admin') {
        this.route.navigate(['/admin']);
      } else {
        this.route.navigate(['/user-dashboard']);
      }
    },
    error: () => {
      alert('Login failed. Invalid credentials');
    }
  });
}

}


