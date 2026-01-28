import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicBar } from './dynamic-bar';

describe('DynamicBar', () => {
  let component: DynamicBar;
  let fixture: ComponentFixture<DynamicBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
