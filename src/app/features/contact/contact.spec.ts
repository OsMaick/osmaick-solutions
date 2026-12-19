import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { Contact } from './contact';

describe('Contact', () => {
  let fixture: ComponentFixture<Contact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();
    fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
  });

  it('requires all contact fields', () => {
    expect(fixture.componentInstance.form.invalid).toBeTrue();
    fixture.componentInstance.sendMessage();
    expect(fixture.componentInstance.submitted()).toBeTrue();
    expect(fixture.componentInstance.prepared()).toBeFalse();
  });

  it('accepts a complete message with a valid email', () => {
    const form = fixture.componentInstance.form;
    form.setValue({
      name: 'Ana',
      email: 'ana@example.com',
      reason: 'Proyecto',
      message: 'Quiero conversar sobre un proyecto.',
    });
    expect(form.valid).toBeTrue();
    form.controls.email.setValue('correo inválido');
    expect(form.controls.email.invalid).toBeTrue();
  });
});
