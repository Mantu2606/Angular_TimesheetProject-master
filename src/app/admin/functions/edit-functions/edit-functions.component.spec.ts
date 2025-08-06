import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditFunctionsComponent } from './edit-functions.component';

describe('EditFunctionsComponent', () => {
  let component: EditFunctionsComponent;
  let fixture: ComponentFixture<EditFunctionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditFunctionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditFunctionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
