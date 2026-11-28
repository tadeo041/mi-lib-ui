import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiUiLib } from './mi-ui-lib';

describe('MiUiLib', () => {
  let component: MiUiLib;
  let fixture: ComponentFixture<MiUiLib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MiUiLib]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MiUiLib);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
