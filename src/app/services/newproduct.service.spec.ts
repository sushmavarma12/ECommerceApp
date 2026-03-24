import { TestBed } from "@angular/core/testing";
import { NewProductService } from './newproduct.service';
describe('NewproductService', () => {
  let service: NewProductService;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NewProductService);
  });
  it('should be created',() => {
    expect(service).toBeTruthy();
  });
});
