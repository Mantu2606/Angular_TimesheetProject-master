import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { EmpServiceService } from '../../../Services/emp-service.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RoleService } from '../../../Services/role.service';

@Component({
  selector: 'app-add-employee',
  imports: [ReactiveFormsModule, RouterModule, CommonModule, HttpClientModule],
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.css',
  providers: [EmpServiceService]
})
export class AddEmployeeComponent {
  employeeForm!: FormGroup;
  submitted = false;
  successMessage = '';
  errorMessage = '';
  roleslist: any[] = [];
  employees: any[] = [];
  currentPage = 1;
  pageSize = 5;
  totalPages = 0;

  constructor(private fb: FormBuilder, private employeeService: EmpServiceService, private router: Router, private roleService: RoleService, private empService: EmpServiceService) { }

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      roleId: ['', Validators.required],
      empCode: ['', [Validators.required, Validators.maxLength(20)]],
      empName: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]*$'), Validators.maxLength(50)]],
      empMobileNo: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      empEmailId: ['', [Validators.required, Validators.email, Validators.maxLength(50)]],
      empPassword: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(20),
          Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{6,20}$')
        ]
      ],
      lineManagerId: ['', Validators.required],
      lineManagerEmailId: ['', Validators.required],
      isActive: ['', Validators.required]
    });

    this.loadRoles();
    this.loadEmployees();
  }

  loadRoles(): void {
    this.roleService.getAllRoles().subscribe({
      next: (data) => { this.roleslist = data },
      error: () => this.errorMessage = 'Failed to load roles'
    });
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

  onSubmit(): void {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (this.employeeForm.invalid) return;

    this.employeeService.addEmployee(this.employeeForm.value).subscribe({
      next: (res) => {
        this.successMessage = res.message;
        this.router.navigate(['/admin/employees']);
        this.employeeForm.reset();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Something went wrong';
      }
    });
  }


}
