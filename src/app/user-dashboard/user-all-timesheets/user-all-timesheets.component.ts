import { Component } from '@angular/core';
import { UserService } from '../../Services/user.service';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../navbar/navbar.component';
import { EncryptionService } from '../../Services/encryption.service';

@Component({
  selector: 'app-user-all-timesheets',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './user-all-timesheets.component.html',
  styleUrls: ['./user-all-timesheets.component.css']
})
export class UserAllTimesheetsComponent {
  Math = Math;
  timesheetList: any[] = [];
  totalCount = 0;
  currentPage = 1;
  pageSize = 10;
  user: any;

  constructor(
    private userService: UserService,
    private encryptionService: EncryptionService
  ) {}

  ngOnInit(): void {
    const encryptedUser = sessionStorage.getItem('user');
    if (encryptedUser) {
      this.user = this.encryptionService.decrypt(encryptedUser);
      console.log("Decrypted user:", this.user);
    }

    this.loadAllTimesheets(this.currentPage, this.pageSize);
  }

  loadAllTimesheets(page = 1, pageSize = 10): void {
    const empId = this.user?.empId;

    if (!empId) {
      console.error('Employee ID not found');
      return;
    }

    this.userService.getUserTimesheets(empId, page, pageSize).subscribe(
      res => {
        this.timesheetList = res.data;
        this.totalCount = res.totalCount;
      },
      err => {
        console.error('Failed to load timesheets:', err);
      }
    );
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadAllTimesheets(page, this.pageSize);
  }
}
