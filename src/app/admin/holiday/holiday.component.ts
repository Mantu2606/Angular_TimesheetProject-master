import { Component } from '@angular/core';
import { TimeslotService } from '../../Services/timeslot.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-holiday',
  imports: [CommonModule,FormsModule],
  templateUrl: './holiday.component.html',
  styleUrl: './holiday.component.css'
})
export class HolidayComponent {
holidays: Date[] = [];
newHolidayDate: string = '';

constructor(private adminService: TimeslotService) { }
ngOnInit() {
  this.loadHolidays();
}

loadHolidays() {
  this.adminService.getHolidays().subscribe(data => {
    this.holidays = data.map(d => new Date(d));
  });
}

addHoliday() {
  if (!this.newHolidayDate) return alert("Select a date");
  this.adminService.addHoliday(new Date(this.newHolidayDate)).subscribe(() => {
    alert("Holiday added");
    this.newHolidayDate = '';
    this.loadHolidays();
  });
}

deleteHoliday(date: Date) {
  if (!confirm("Delete this holiday?")) return;
  this.adminService.deleteHoliday(date).subscribe(() => {
    alert("Holiday deleted");
    this.loadHolidays();
  });
}

}
