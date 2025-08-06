import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModuleService } from '../../../Services/module.service';
import { HttpClientModule } from '@angular/common/http';
import { FunctionService } from '../../../Services/function.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { EncryptionService } from '../../../Services/encryption.service';

@Component({
  selector: 'app-add-modules',
  imports: [HttpClientModule, ReactiveFormsModule, CommonModule],
  templateUrl: './add-modules.component.html',
  styleUrl: './add-modules.component.css'
})
export class AddModulesComponent {
  moduleForm!: FormGroup;
  successMessage: string = '';
  functions: any[] = [];
  user: any;

  constructor(private fb: FormBuilder, private moduleService: ModuleService, private functionService: FunctionService, private router: Router, private encryptionService: EncryptionService) { }

  ngOnInit(): void {
    const encryptedUser = sessionStorage.getItem('user');
    if (encryptedUser) {
      this.user = this.encryptionService.decrypt(encryptedUser);
    }
    this.moduleForm = this.fb.group({
      FUN_ID: ['', Validators.required],
      MOD_CODE: ['', [Validators.required, Validators.maxLength(10)]],
      MOD_NAME: ['', [Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]+$')]],
      IS_ACTIVE: [true],
      CREATED_BY: [this.user?.empName, Validators.required],

    });
    this.loadFunctions();
  }

  onSubmit(): void {
    if (this.moduleForm.valid) {
      this.moduleService.insertModule(this.moduleForm.value).subscribe({
        next: (res) => {
          this.successMessage = res.message;
          this.moduleForm.reset({ IS_ACTIVE: true });
          this.router.navigate(['/admin/modules']);
        },
        error: (err) => {
          console.error('Insert error', err);
        }
      });
    }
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
