import { Component, OnInit } from '@angular/core';
import { AddTimeslot, Timeslot, TimeslotService } from '../../../Services/timeslot.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { EncryptionService } from '../../../Services/encryption.service';

@Component({
  selector: 'app-add-timeslot',
  imports: [HttpClientModule, CommonModule, ReactiveFormsModule],
  templateUrl: './add-timeslot.component.html',
  styleUrl: './add-timeslot.component.css',
  providers:[TimeslotService]
})
export class AddTimeslotComponent implements OnInit{
timeslots: Timeslot[] = [];
  slotForm!: FormGroup;
  loading = false;
  error: string | null = null;
  user: any;

  constructor(private svc: TimeslotService, private fb: FormBuilder, private encryptionService: EncryptionService) {}

  ngOnInit(): void {
    
    const encryptedUser = sessionStorage.getItem('user');
    if (encryptedUser) {
      this.user = this.encryptionService.decrypt(encryptedUser);
    }
    this.loadSlots();
    this.slotForm = this.fb.group({
      timeslot: ['', Validators.required],
      createdBy: [this.user?.empName, Validators.required],
      isActive: [true]
    });
  }

  loadSlots(): void {
    this.loading = true;
    this.svc.getAllTimeslots().subscribe({
      next: data => { this.timeslots = data; this.loading = false; },
      error: err => { this.error = err.message; this.loading = false; }
    });
  }

 onSubmit(): void {
  if (this.slotForm.invalid) return;

  const dto: AddTimeslot = {
    TIMESLOT: this.slotForm.value.timeslot,
    CREATED_BY: this.slotForm.value.createdBy,
    IS_ACTIVE: this.slotForm.value.isActive
  };

  this.svc.insertTimeslot(dto).subscribe({
    next: res => {
      alert(res.message);
      this.slotForm.reset({ timeslot: '', createdBy: '', isActive: true });
      this.loadSlots();
    },
    error: err => alert(`Insert failed: ${err.message}`)
  });
}

}
