import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RoleService } from '../../../Services/role.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EncryptionService } from '../../../Services/encryption.service';

@Component({
  selector: 'app-add-role',
  imports: [ReactiveFormsModule, HttpClientModule, CommonModule],
  templateUrl: './add-role.component.html',
  styleUrl: './add-role.component.css',
  providers: [RoleService]
})
export class AddRoleComponent implements OnInit {
  roleForm!: FormGroup;
  successMessage = '';
  errorMessage = '';
  user: any;

  constructor(
    private fb: FormBuilder,
    private roleService: RoleService,
    private router: Router,
    private encryptionService: EncryptionService // Assuming you have an encryption service for user data
  ) { }

  ngOnInit(): void {
    const encryptedUser = sessionStorage.getItem('user');
    if (encryptedUser) {
      this.user = this.encryptionService.decrypt(encryptedUser);
    }
    this.roleForm = this.fb.group({
      roleCode: ['', [Validators.required, Validators.maxLength(50)]],
      roleName: [
        '',
        [
          Validators.required,
          Validators.maxLength(50),
          Validators.pattern('^[a-zA-Z ]+$') // Only letters and spaces
        ]
      ],
      isActive: [true, Validators.required],
      createdBy: [this.user?.empName || '', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.roleForm.invalid) return;

    this.roleService.addRole(this.roleForm.value).subscribe({
      next: (res) => {
        this.successMessage = res.message;
        this.errorMessage = '';
        this.roleForm.reset({ isActive: true, createdBy: 'admin' });
        setTimeout(() => this.router.navigate(['/admin/roles']), 1500);
      },
      error: (err) => {
        this.successMessage = '';
        this.errorMessage = err.error?.message || 'Failed to add role';
      }
    });
  }
}
