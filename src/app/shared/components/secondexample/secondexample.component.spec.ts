import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondexampleComponent } from './secondexample.component';

describe('SecondexampleComponent', () => {
  let component: SecondexampleComponent;
  let fixture: ComponentFixture<SecondexampleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SecondexampleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecondexampleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
