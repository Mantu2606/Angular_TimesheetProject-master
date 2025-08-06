import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProjectService } from '../../../Services/project.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ClientService } from '../../../Services/client.service';
import { EncryptionService } from '../../../Services/encryption.service';

@Component({
  selector: 'app-add-project',
  imports: [CommonModule, HttpClientModule, ReactiveFormsModule],
  templateUrl: './add-project.component.html',
  styleUrl: './add-project.component.css',
  providers: [ProjectService,ClientService]
})
export class AddProjectComponent implements OnInit {
projectForm!: FormGroup;
  successMessage = '';
  errorMessage = '';
  clients: any[] = [];
  user: any;
  constructor(private fb: FormBuilder, private projectService: ProjectService, private router: Router, private clientService: ClientService, private encryptionService: EncryptionService) {}

  ngOnInit(): void {
    const encryptedUser = sessionStorage.getItem('user');
    if (encryptedUser) {
      this.user = this.encryptionService.decrypt(encryptedUser);
    }
    this.projectForm = this.fb.group({
      clientId: [null, Validators.required],
    projCode: ['', [Validators.required, Validators.maxLength(10)]],
    projName: ['', [Validators.required, Validators.maxLength(100)]],
    projDesc: ['', [Validators.maxLength(250)]],
    createdBy: [this.user.empName], // Optional: add validation if needed
    isActive: [true, Validators.required]
    });
    this.loadClients();
  }

  onSubmit(): void {
    if (this.projectForm.invalid) return;

    this.projectService.addProject(this.projectForm.value).subscribe({
      next: (res) => {
        this.successMessage = res.message;
        setTimeout(() => this.router.navigate(['/admin/projects']), 1000);
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Failed to add project';
      }
    });
  }

  loadClients(): void {
    this.clientService.getAllClients().subscribe({
      next: (data) => {
        this.clients = data;
        console.log('Clients loaded:', this.clients);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to load clients';
      }
    });
  }
}
