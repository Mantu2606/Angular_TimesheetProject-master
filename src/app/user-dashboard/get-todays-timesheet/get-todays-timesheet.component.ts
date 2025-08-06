import { Component, OnInit } from '@angular/core';
import { UserService } from '../../Services/user.service';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../navbar/navbar.component';
import { EncryptionService } from '../../Services/encryption.service';

@Component({
  selector: 'app-get-todays-timesheet',
  imports: [CommonModule , NavbarComponent],
  templateUrl: './get-todays-timesheet.component.html',
  styleUrl: './get-todays-timesheet.component.css'
})
export class GetTodaysTimesheetComponent implements OnInit {
  Math = Math;
timesheets: any[] = [];
totalCount: number = 0;
currentPage: number = 1;
pageSize: number = 10;
// empId = 1; // Set dynamically for logged-in user if needed
user: any;

constructor(private userService: UserService, private encryptionService: EncryptionService) {}
ngOnInit() {
  const encryptedUser = sessionStorage.getItem('user');
    if (encryptedUser) {
      this.user = this.encryptionService.decrypt(encryptedUser);
      console.log("Decrypted user:", this.user);
    }
  this.loadTodaysTimesheet();
}

loadTodaysTimesheet() {
  const empId = this.user?.empId;
  this.userService.getTodaysTimesheet(empId, this.currentPage, this.pageSize).subscribe(
    (res: any) => {
      this.timesheets = res.timesheets;
      this.totalCount = res.totalCount;
    },
    (err) => {
      console.error('Error fetching timesheet', err);
    }
  );
}

onPageChange(page: number) {
  this.currentPage = page;
  this.loadTodaysTimesheet();
}
}
