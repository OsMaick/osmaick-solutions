import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly fb = inject(FormBuilder);
  readonly email = 'michaelvera426@gmail.com';
  readonly submitted = signal(false);
  readonly prepared = signal(false);
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    reason: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(3000)]],
  });

  sendMessage(): void {
    this.submitted.set(true);
    this.prepared.set(false);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, email, reason, message } = this.form.getRawValue();
    const subject = encodeURIComponent(`Contacto de portafolio · ${reason}`);
    const body = encodeURIComponent(`Nombre: ${name.trim()}\nCorreo: ${email.trim()}\nMotivo: ${reason}\n\n${message.trim()}`);
    this.prepared.set(true);
    window.location.href = `mailto:${this.email}?subject=${subject}&body=${body}`;
  }

}
