import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewByIdComponentComponent } from './view-by-id-component.component';

describe('ViewByIdComponentComponent', () => {
  let component: ViewByIdComponentComponent;
  let fixture: ComponentFixture<ViewByIdComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewByIdComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewByIdComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
