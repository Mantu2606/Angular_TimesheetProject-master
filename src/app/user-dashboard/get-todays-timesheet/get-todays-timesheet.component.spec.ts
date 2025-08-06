import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetTodaysTimesheetComponent } from './get-todays-timesheet.component';

describe('GetTodaysTimesheetComponent', () => {
  let component: GetTodaysTimesheetComponent;
  let fixture: ComponentFixture<GetTodaysTimesheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetTodaysTimesheetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetTodaysTimesheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
