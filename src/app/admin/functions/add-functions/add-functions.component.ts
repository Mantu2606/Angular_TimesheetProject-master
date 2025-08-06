import { Component } from '@angular/core';
import { FormGroup, Validators, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FunctionModel, FunctionService } from '../../../Services/function.service';
import { HttpClientModule } from '@angular/common/http';
import { Role, RoleService } from '../../../Services/role.service';
import { CommonModule } from '@angular/common';
import { EncryptionService } from '../../../Services/encryption.service';

@Component({
  selector: 'app-add-functions',
  imports: [ReactiveFormsModule, HttpClientModule, CommonModule],
  templateUrl: './add-functions.component.html',
  styleUrl: './add-functions.component.css',
  providers:[FunctionService, RoleService]
})
export class AddFunctionsComponent {
functionForm!: FormGroup;
fb: FormBuilder;
  roleslist: Role[]=[];
   errorMessage: string | undefined;
  user: any;

constructor(fb: FormBuilder, private functionService:FunctionService, private roleService: RoleService, private encryptionService: EncryptionService) {
  this.fb = fb;
}

ngOnInit(): void {
   const encryptedUser = sessionStorage.getItem('user');
    if (encryptedUser) {
      this.user = this.encryptionService.decrypt(encryptedUser);
    }
  // this.loadFunctions(); // Load list
  this.functionForm = this.fb.group({
     rolE_ID: ['', Validators.required],
    fuN_CODE: ['', [Validators.required, Validators.maxLength(10)]],
    fuN_NAME: ['', [Validators.required, Validators.maxLength(100)]],
    createD_BY: [this.user?.empName || '', [Validators.required, Validators.maxLength(50)]],
    iS_ACTIVE: [true, Validators.required]
  });

  this.loadRoles();
}

addFunction() {
  if (this.functionForm.invalid) return;

  const newFunction: FunctionModel = this.functionForm.value;
  this.functionService.insertFunction(newFunction).subscribe({
    next: (res) => {
      alert('Function inserted successfully!');
      this.functionForm.reset({ iS_ACTIVE: true });
      // this.loadFunctions(); // Reload table
      console.log(newFunction)
    },
    error: (err) => {
      console.error('Insert error:', err);
      alert('Failed to insert function.');
    }
  });
}


loadRoles(): void {
    this.roleService.getAllRoles().subscribe({
      next: (data) => {this.roleslist = data; console.log(this.roleslist)},
      error: () => this.errorMessage = 'Failed to load roles'
    });
  }
}
