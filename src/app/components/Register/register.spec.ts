import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Register } from './register';
import { Component } from '@angular/core';

describe('Register', () => {
  let Component: Register;
  let fixture: ComponentFixture<Register>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({ 
      imports: [Register]
    })
    .compileComponents();
    fixture = TestBed.createComponent(Register);
    Component = fixture.componentInstance;
    await fixture.whenStable();
  });
  it('should create', () => {
    expect(Component).toBeTruthy();
  });
});
function compileComponents() {
  throw new Error('Function not implemented.');
}

