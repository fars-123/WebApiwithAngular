import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DBInsertComponent } from './dbinsert.component';

describe('DBInsertComponent', () => {
  let component: DBInsertComponent;
  let fixture: ComponentFixture<DBInsertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DBInsertComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DBInsertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
