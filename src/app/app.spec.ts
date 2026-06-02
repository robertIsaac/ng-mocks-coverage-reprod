import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { Foo } from './foo/foo';
import { Component } from '@angular/core';

@Component({
  selector: 'app-foo',
  template: '',
})
class MockFoo {}

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .overrideComponent(App, {
        remove: { imports: [Foo] },
        add: { imports: [MockFoo] },
      })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});
