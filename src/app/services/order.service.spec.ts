import { TestBed } from '@angular/core/testing';

import { OrderS } from './order.service';

describe('Orders', () => {
  let service: OrderS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OrderS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
