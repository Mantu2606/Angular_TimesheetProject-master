import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EditModule, FunctionModel, Module, ModuleService } from '../../../Services/module.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { forkJoin } from 'rxjs';
import { FunctionService } from '../../../Services/function.service';

@Component({
  imports: [ReactiveFormsModule, CommonModule, HttpClientModule, FormsModule],
  selector: 'app-edit-modules',
  templateUrl: './edit-modules.component.html',
  styleUrls: ['./edit-modules.component.css'],
  providers: [ModuleService, FunctionService]
})
export class EditModulesComponent implements OnInit {
  moduleForm!: FormGroup;
  moduleId!: number;
  errorMessage = '';
  successMessage = '';
  functions: any[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private moduleService: ModuleService,
    private functionService: FunctionService
  ) { }

  ngOnInit(): void {
    // Initialize form
    this.moduleForm = this.fb.group({
      FUN_ID: ['', Validators.required],
      MOD_CODE: ['', [Validators.required, Validators.maxLength(10)]],
      MOD_NAME: ['', [Validators.required, Validators.maxLength(50)]],
      IS_ACTIVE: [true, Validators.required],
      UPDATED_BY: ['admin'], // Or get from session
    });

    // Get module ID from URL and load data
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      if (id) {
        this.moduleId = id;
        this.loadModuleData(id);
      }
    });

    this.loadFunctions();
  }

  loadModuleData(id: number): void {
    this.moduleService.getModuleById(id).subscribe({
      next: (mod) => {
        this.moduleForm.patchValue({
          FUN_ID: mod.fuN_ID,
          MOD_CODE: mod.moD_CODE,
          MOD_NAME: mod.moD_NAME,
          UPDATED_BY: 'admin',
          IS_ACTIVE: mod.iS_ACTIVE
        });
      },
      error: (err) => {
        console.error('Failed to load module:', err);
        this.errorMessage = 'Failed to load module details.';
      }
    });
  }

  onUpdateModule(): void {
    if (this.moduleForm.valid) {
      const updatedModule = this.moduleForm.value;

      this.moduleService.updateModule(this.moduleId, updatedModule).subscribe({
        next: (res) => {
          this.successMessage = 'Module updated successfully!';
          alert(this.successMessage);
          this.router.navigate(['/admin/modules']); // Go back to module list
        },
        error: (err) => {
          console.error('Update failed:', err);
          this.errorMessage = 'Failed to update module.';
          console.log(updatedModule)
        }
      });
    } else {
      this.errorMessage = 'Please fill out all required fields.';
    }
  }

  cancel(): void {
    this.router.navigate(['/admin/modules']);
  }

  loadFunctions() {
    this.functionService.getAllFunctions().subscribe({
      next: (res) => {
        this.functions = res;
      },
      error: (err) => {
        console.error('Error loading functions:', err);
      }
    });
  }
}
