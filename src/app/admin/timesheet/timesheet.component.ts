import { Component, OnInit } from '@angular/core';
import { TimesheetAdmin, UserService } from '../../Services/user.service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-timesheet',
  imports: [HttpClientModule, CommonModule],
  templateUrl: './timesheet.component.html',
  styleUrl: './timesheet.component.css',
  providers: [UserService]
})
export class TimesheetComponent implements OnInit {

  list: any[] = [];
  loading = false;
  error = '';
  currentPage: number = 1;
  pageSize: number = 5;
  totalRecords: number = 0;
  totalPages: number = 0;

  constructor(private svc: UserService) { }

  ngOnInit(): void {
    this.loading = true;
    this.fetchTimesheets();

  }

  goToPage(page: number): void {
    if (
      page >= 1 &&
      this.totalPages !== undefined &&
      page <= this.totalPages &&
      page !== this.currentPage
    ) {
      this.currentPage = page;
      this.fetchTimesheets();
    }
  }

  getVisiblePages(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    const start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(this.totalPages ?? 1, start + maxVisible - 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  }

  fetchTimesheets(): void {
    this.loading = true;
    this.error = '';

    this.svc.getAdminTimesheets(this.currentPage, this.pageSize).subscribe({
      next: res => {
        this.list = res.data;
        this.totalRecords = res.totalCount;
        this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
        this.loading = false;
      },
      error: err => {
        this.error = err.message || 'Error loading data';
        this.loading = false;
      }
    });
  }

}
