import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhothoesDashboardComponent } from './phothoes-dashboard.component';

describe('PhothoesDashboardComponent', () => {
  let component: PhothoesDashboardComponent;
  let fixture: ComponentFixture<PhothoesDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PhothoesDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhothoesDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
