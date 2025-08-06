import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { EmployeeComponent } from '../employee/employee.component';
import { LoginService } from '../../Services/login.service';

@Component({
  selector: 'app-admin-panel',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './admin-panel.component.html',
  styleUrl: './admin-panel.component.css'
})
export class AdminPanelComponent {
  constructor(private logoutMethod: LoginService) {}
  logout() {
    this.logoutMethod.logout();
  }
}
