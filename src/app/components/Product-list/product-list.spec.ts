import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductList } from './product-list';

describe('ProductList', () => {
  let component: ProductList;
  let fixture: ComponentFixture<ProductList>;
  beforeEach(async () => {
    TestBed.configureTestingModule({
            imports :[ProductList]
  })
    .compileComponents();
    fixture = TestBed.createComponent(ProductList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

function compileComponents() {
  throw new Error('Function not implemented.');
}
