import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientService } from '../../../Services/client.service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { EncryptionService } from '../../../Services/encryption.service';

@Component({
  selector: 'app-add-client',
  imports: [ReactiveFormsModule, HttpClientModule, CommonModule],
  templateUrl: './add-client.component.html',
  styleUrl: './add-client.component.css',
  providers: [ClientService]
})
export class AddClientComponent implements OnInit {
  clientForm!: FormGroup;
  message: string = '';
  user: any;

  constructor(private fb: FormBuilder, private clientService: ClientService, private encryptionService: EncryptionService) { }

  ngOnInit(): void {
    const encryptedUser = sessionStorage.getItem('user');
    if (encryptedUser) {
      this.user = this.encryptionService.decrypt(encryptedUser);
    }
    this.clientForm = this.fb.group({
      CLIENT_CODE: ['', Validators.required],
      CLIENT_NAME: ['',[ Validators.required,Validators.pattern('^[a-zA-Z ]+$') ]],
      CREATED_BY: [this.user?.empName || '', Validators.required],
      CREATED_DATE: [new Date()],
      // UPDATED_BY: [this.user?.empName || '', Validators.required],
      // UPDATED_DATE: [new Date()],
      IS_ACTIVE: [true]
    });

  }

  onAddClient() {
  if (this.clientForm.invalid) {
    this.message = 'Please fill all required fields.';
    return;
  }

  this.clientService.addClient(this.clientForm.value).subscribe({
    next: () => {
      this.message = 'Client added successfully.';
      this.clientForm.reset();  // optional
    },
    error: (err) => {
      console.error('Error adding client:', err.error?.errors);
      this.message = 'Failed to add client. Check required fields.';
    }
  });
}


}
