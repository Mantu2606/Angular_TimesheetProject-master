import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Employee, EmpServiceService } from '../../../Services/emp-service.service';
import { RoleService } from '../../../Services/role.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './edit-employee.component.html',
  styleUrl: './edit-employee.component.css'
})
export class EditEmployeeComponent implements OnInit {
  @Input() selectedEmployee!: Employee;

  employeeForm!: FormGroup;
  submitted = false;
  message = '';
  roleslist: any[] = [];
  errorMessage: string | undefined;
  employees: any[] = [];
  successMessage: any;
  currentPage = 1;
  pageSize = 5;
  totalPages = 0;

  constructor(
    private fb: FormBuilder,
    private empService: EmpServiceService,
    private roleService: RoleService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadRoles();
    const empId = +this.route.snapshot.paramMap.get('id')!;
    this.loadEmployee(empId);
    this.loadEmployees();
  }

  loadEmployee(empId: number): void {
    this.empService.getEmployeeById(empId).subscribe({
      next: (emp) => {
        this.initForm(emp);
      },
      error: () => alert('Failed to load employee')
    });
  }

  initForm(emp: Employee): void {
    this.employeeForm = this.fb.group({
      empId: [emp.empId],
      roleId: [emp.roleId, Validators.required],
      empCode: [emp.empCode, Validators.required],
      empName: [emp.empName, [Validators.required, Validators.pattern('^[A-Za-z ]+$')]],
      empMobileNo: [
        emp.empMobileNo,
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$') // Only 10-digit numbers
        ]
      ],
      empEmailId: [
        emp.empEmailId,
        [
          Validators.required,
          Validators.email
        ]
      ],
      empPassword: [
        emp.empPassword,
        [
          Validators.required,
          Validators.minLength(6),
          Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{6,}$')
          // At least 1 lowercase, 1 uppercase, 1 number, 1 special character
        ]
      ],
      isActive: [emp.isActive],
      updatedBy: ['admin'],
      lineManagerId: [emp.lineManagerId],
      lineManagerEmailId: [emp.lineManagerEmailId]
    });

  }

  onSubmit(): void {
    this.submitted = true;

    if (this.employeeForm.invalid) {
      return;
    }

    this.empService.updateEmployee(this.employeeForm.value).subscribe({
      next: (res) => {
        this.successMessage = res.message;
        this.router.navigate(['/admin/employees']); // redirect after update

      },
      error: (err) => {
        console.error(err);
        alert('Error updating employee.');
      }
    });
  }

  loadRoles(): void {
    this.roleService.getAllRoles().subscribe({
      next: (data) => {
        this.roleslist = data;
        console.log('Roles loaded:', this.roleslist);
      },
      error: () => {
        this.errorMessage = 'Failed to load roles';
      }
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

}
