import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlloldersComponent } from './allolders.component';

describe('AlloldersComponent', () => {
  let component: AlloldersComponent;
  let fixture: ComponentFixture<AlloldersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlloldersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AlloldersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
