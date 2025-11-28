import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomevComponent } from './homev.component';

describe('HomevComponent', () => {
  let component: HomevComponent;
  let fixture: ComponentFixture<HomevComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HomevComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomevComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
