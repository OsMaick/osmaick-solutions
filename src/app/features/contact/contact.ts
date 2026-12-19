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
  readonly accessKey = '858d60fc-c030-4c86-b9cd-67648abb8b7e';
  readonly submitted = signal(false);
  readonly prepared = signal(false);
  readonly sending = signal(false);
  readonly success = signal(false);
  readonly error = signal<string | null>(null);
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    reason: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(3000)]],
  });

  sendMessage(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    this.submitted.set(true);
    this.prepared.set(false);
    this.success.set(false);
    this.error.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (!event) {
      return;
    }

    this.sending.set(true);

    const formElement = event.target as HTMLFormElement;
    const formData = new FormData(formElement);

    fetch('https://api.contactform.dev/submit', {
      method: 'POST',
      body: formData
    })
    .then(async (response) => {
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Error al enviar el mensaje');
      }
      this.success.set(true);
      this.form.reset();
      this.submitted.set(false);
    })
    .catch((err) => {
      this.error.set(err.message || 'Error de conexión. Intenta de nuevo.');
    })
    .finally(() => {
      this.sending.set(false);
    });
  }

}
