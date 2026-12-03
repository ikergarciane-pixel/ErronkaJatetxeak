import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JatetxeXehetasuna } from './jatetxe-xehetasuna';

describe('JatetxeXehetasuna', () => {
  let component: JatetxeXehetasuna;
  let fixture: ComponentFixture<JatetxeXehetasuna>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JatetxeXehetasuna],
    }).compileComponents();

    fixture = TestBed.createComponent(JatetxeXehetasuna);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
