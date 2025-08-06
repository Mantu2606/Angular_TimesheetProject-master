import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserAllTimesheetsComponent } from './user-all-timesheets.component';

describe('UserAllTimesheetsComponent', () => {
  let component: UserAllTimesheetsComponent;
  let fixture: ComponentFixture<UserAllTimesheetsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserAllTimesheetsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserAllTimesheetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
