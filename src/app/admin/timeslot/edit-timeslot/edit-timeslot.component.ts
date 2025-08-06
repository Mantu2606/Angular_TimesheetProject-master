import { Component, OnInit } from '@angular/core';
import { Timeslot, TimeslotService } from '../../../Services/timeslot.service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-timeslot',
  imports: [HttpClientModule,CommonModule, FormsModule],
  templateUrl: './edit-timeslot.component.html',
  styleUrl: './edit-timeslot.component.css',
  providers:[TimeslotService]
})
export class EditTimeslotComponent implements OnInit{
 timeslots: Timeslot[] = [];
  editingSlotId: number | null = null;
  editedTimeslot = '';
  timeslotInput: any;
  constructor(private svc: TimeslotService) {}

  ngOnInit(): void {
    this.loadSlots();
  }

  loadSlots(): void {
    this.svc.getAllTimeslots().subscribe(data => this.timeslots = data);
  }

  onEditClick(slot: Timeslot): void {
    this.editingSlotId = slot.sloT_ID;
    this.editedTimeslot = slot.timeslot;
  }

  saveEdit(): void {
    const slot = this.timeslots.find(s => s.sloT_ID === this.editingSlotId)!;
    slot.timeslot = this.editedTimeslot;
    this.svc.updateTimeslot(slot.sloT_ID, slot).subscribe(() => {
      alert('Updated!');
      this.editingSlotId = null;
    });
  }

  cancelEdit(): void {
    this.editingSlotId = null;
  }
}
