import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteTaking } from './note-taking';

describe('NoteTaking', () => {
  let component: NoteTaking;
  let fixture: ComponentFixture<NoteTaking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteTaking]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoteTaking);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
