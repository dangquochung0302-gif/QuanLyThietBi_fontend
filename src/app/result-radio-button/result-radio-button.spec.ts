import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultRadioButton } from './result-radio-button';

describe('ResultRadioButton', () => {
  let component: ResultRadioButton;
  let fixture: ComponentFixture<ResultRadioButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultRadioButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResultRadioButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
