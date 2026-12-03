import { TestBed } from '@angular/core/testing';
import { Jatetxeak } from './jatetxeak';

describe('Jatetxeak', () => {
  let service: Jatetxeak;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Jatetxeak);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
