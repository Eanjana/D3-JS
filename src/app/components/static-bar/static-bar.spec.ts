import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaticBar } from './static-bar';

describe('StaticBar', () => {
  let component: StaticBar;
  let fixture: ComponentFixture<StaticBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaticBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StaticBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
