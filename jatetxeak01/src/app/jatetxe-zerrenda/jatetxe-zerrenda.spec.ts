import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JatetxeZerrenda } from './jatetxe-zerrenda';

describe('JatetxeZerrenda', () => {
  let component: JatetxeZerrenda;
  let fixture: ComponentFixture<JatetxeZerrenda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JatetxeZerrenda],
    }).compileComponents();

    fixture = TestBed.createComponent(JatetxeZerrenda);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
