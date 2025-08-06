import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { LoginService } from '../Services/login.service';
import { EncryptionService } from '../Services/encryption.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  user: any;
 loggedIn = false;
 currentTime: string = '';
  constructor(private router: Router, private logoutMethod:LoginService ,   private encryptionService: EncryptionService) {}

  ngOnInit(): void {
    this.updateTime();
  setInterval(() => {
    this.updateTime();
  }, 1000); // Update every second
   const encryptedUser = sessionStorage.getItem('user');
    if (encryptedUser) {
      this.user = this.encryptionService.decrypt(encryptedUser); // ✅ decrypted
    } else {
      this.router.navigate(['/']); // if not logged in
    }
       this.checkLoginStatus();
  }
 checkLoginStatus(): void {
    this.loggedIn = !!sessionStorage.getItem('user');
  }
  
  logout() {
    this.logoutMethod.logout(); 
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }

  loadAllTimesheets(){
    this.router.navigate(['/user-all-timesheets']);
  }

  loadTodayTimesheet() {
    this.router.navigate(['/get-todays-timesheet']);
  }

  fillTimesheet() {
    this.router.navigate(['/user-dashboard']);
  }

  updateTime(): void {
  const now = new Date();
  this.currentTime = now.toLocaleTimeString(); // You can customize this format if needed
}
}

