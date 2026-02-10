import { TestBed } from '@angular/core/testing';

import { PizzaStateServiceService } from './pizza-state.service';

describe('PizzaStateServiceService', () => {
  let service: PizzaStateServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PizzaStateServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
