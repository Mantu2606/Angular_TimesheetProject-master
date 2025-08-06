import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../../Services/project.service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ClientService } from '../../../Services/client.service';
import { EncryptionService } from '../../../Services/encryption.service';

@Component({
  selector: 'app-edit-project',
  imports: [HttpClientModule, ReactiveFormsModule, CommonModule],
  templateUrl: './edit-project.component.html',
  styleUrl: './edit-project.component.css',
  providers: [ProjectService, ClientService]
})
export class EditProjectComponent implements OnInit {
 projectForm!: FormGroup;
  projectId!: number;
  successMessage = '';
  errorMessage = '';
  clients: any[] = [];
  clientsList: any[] = [];
  user: any;
  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private route: ActivatedRoute,
    private router: Router,
    private clientService: ClientService,
    private encryptionService: EncryptionService
  ) {}

  ngOnInit(): void {
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
    this.initForm();
    this.loadProject();
    this.loadClients();
  }

  initForm(): void {
    const encryptedUser = sessionStorage.getItem('user');
    if (encryptedUser) {
      this.user = this.encryptionService.decrypt(encryptedUser);
    }
    this.projectForm = this.fb.group({
      projId: [this.projectId],
    clientId: [null, Validators.required],
    clientName: ['', [Validators.required, Validators.maxLength(100)]],
    projCode: ['', [Validators.required, Validators.maxLength(10)]],
    projName: ['', [Validators.required, Validators.maxLength(100)]],
    projDesc: ['', [Validators.maxLength(250)]],
    updatedBy: [this.user.empName], // You can add Validators.maxLength(50) if needed
    isActive: [true, Validators.required]
    });
  }

  loadProject(): void {
    this.projectService.getAllProjects().subscribe({
      next: (projects) => {
        const project = projects.find(p => p.projId === this.projectId);
        if (project) {
          this.projectForm.patchValue(project);
        } else {
          this.errorMessage = 'Project not found';
        }
      },
      error: () => this.errorMessage = 'Failed to load project'
    });
  }

  onSubmit(): void {
    if (this.projectForm.invalid) return;

    this.projectService.updateProject(this.projectForm.value).subscribe({
      next: (res) => {
        this.successMessage = res.message;
        setTimeout(() => this.router.navigate(['/admin/projects']), 1000);
      },
      error: (err) => this.errorMessage = err?.error?.message || 'Update failed'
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
