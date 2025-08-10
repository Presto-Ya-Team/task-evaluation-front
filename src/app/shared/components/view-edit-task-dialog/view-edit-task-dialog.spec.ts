import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewEditTaskDialog } from './view-edit-task-dialog';

describe('ViewEditTaskDialog', () => {
  let component: ViewEditTaskDialog;
  let fixture: ComponentFixture<ViewEditTaskDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewEditTaskDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewEditTaskDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
