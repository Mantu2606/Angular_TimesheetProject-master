import { Component, OnInit } from '@angular/core';
import { Employee, EmpServiceService } from '../../Services/emp-service.service';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
// import { EditEmployeeComponent } from './edit-employee/edit-employee.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee',
  imports: [CommonModule, HttpClientModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css',
  providers: [EmpServiceService]
})
export class EmployeeComponent implements OnInit {
  currentPage = 1;
  pageSize = 10;
  totalPages = 0;
  constructor(private empService: EmpServiceService, private http: HttpClient, private router: Router) { }

  employees: any[] = [];
  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(page: number = 1): void {
    this.currentPage = page;
    this.empService.getEmployees(page, this.pageSize).subscribe({
      next: (res) => {
        this.employees = res.data;
        this.totalPages = Math.ceil(res.totalCount / this.pageSize);
        console.log('Paginated employees loaded:', this.employees);
      },
      error: (err) => {
        console.error('Error loading paginated employees:', err);
      }
    });
  }

  selectedEmployee!: Employee;
  showEditForm = false;

  edit(emp: Employee): void {
    this.selectedEmployee = emp;
    this.showEditForm = true;
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.empService.deleteEmployee(id).subscribe({
        next: (res) => {
          alert(res.message);
          this.loadEmployees(); // Refresh the list after delete
        },
        error: (err) => {
          console.error('Delete error:', err);
          alert('Error deleting employee');
        }
      });
    }
  }

  editEmployee(id: number): void {
    if (!id) {
      console.error('Employee ID is missing');
      return;
    }

    this.router.navigate(['/admin/employees/edit', id]);
  }

// Next Page
nextPage(): void {
  if (this.currentPage < this.totalPages) {
    this.loadEmployees(this.currentPage + 1);
  }
}

// Previous Page
previousPage(): void {
  if (this.currentPage > 1) {
    this.loadEmployees(this.currentPage - 1);
  }
}

// First Page
goToFirstPage(): void {
  if (this.currentPage !== 1) {
    this.loadEmployees(1);
  }
}

// Last Page
goToLastPage(): void {
  if (this.currentPage !== this.totalPages) {
    this.loadEmployees(this.totalPages);
  }
}

}
