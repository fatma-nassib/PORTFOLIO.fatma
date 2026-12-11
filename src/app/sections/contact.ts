import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CONTACT_FORM_ENDPOINT, CONTACT_LINKS, PROFILE } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { Stagger } from '../shared/stagger.directive';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Icon, Stagger],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="page-section">
      <div class="panel-ink relative overflow-hidden rounded-[32px] px-6 py-12 sm:px-10 md:px-14 md:py-16">
        <span class="kanga absolute inset-x-0 top-0 text-accent-soft/40" aria-hidden="true"></span>
        <div
          class="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-accent/25 blur-3xl"
          aria-hidden="true"
        ></div>

        <div class="relative grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div class="flex flex-col gap-8 lg:col-span-6">
            <p class="eyebrow flex items-center gap-3 text-white/60">
              <span class="text-accent-soft">(07)</span> Contact
            </p>
            <h2 class="screamer text-[clamp(48px,7vw,96px)]">
              Let’s build something <span class="italic text-accent-soft">useful.</span>
            </h2>
            <p class="max-w-md leading-relaxed text-white/70">
              Open to graduate roles in software development, cybersecurity and networking,
              and to project enquiries.
            </p>

            <a
              [href]="'mailto:' + email"
              class="link-draw w-fit font-display text-[clamp(22px,2.6vw,34px)] text-panel-fg hover:text-accent-soft"
            >
              {{ email }}
            </a>

            <ul appStagger [staggerGap]="60" class="mt-2 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              @for (link of links; track link.label) {
                <li class="bg-panel">
                  <a
                    [href]="link.href"
                    [title]="link.title"
                    [attr.aria-label]="link.title"
                    [attr.target]="link.href.startsWith('http') ? '_blank' : null"
                    [attr.rel]="link.href.startsWith('http') ? 'noopener noreferrer' : null"
                    class="group flex items-center gap-3 px-4 py-3.5 transition-colors duration-300 hover:bg-white/5"
                  >
                    <app-icon [name]="link.icon" sizeClass="h-4 w-4 shrink-0 text-accent-soft" />
                    <span class="flex min-w-0 flex-col">
                      <span class="mono text-[10px] uppercase text-white/50">{{ link.label }}</span>
                      <span class="truncate text-sm text-white/90">{{ link.value }}</span>
                    </span>
                    <app-icon
                      name="arrow-up-right"
                      sizeClass="ml-auto h-3.5 w-3.5 shrink-0 text-white/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"
                    />
                  </a>
                </li>
              }
            </ul>
          </div>

          <form
            [formGroup]="form"
            (ngSubmit)="submit()"
            class="flex w-full min-w-0 flex-col gap-2 lg:col-span-6 lg:pt-14"
            novalidate
          >
            <p class="mono mb-2 text-[11px] uppercase text-white/50">Or send a message</p>

            <label class="sr-only" for="name">Your name</label>
            <input
              id="name"
              type="text"
              formControlName="name"
              placeholder="Your name"
              autocomplete="name"
              class="field"
              [class.is-invalid]="showError('name')"
            />
            @if (showError('name')) {
              <p class="text-xs text-[#f2a48a]">Please enter your name.</p>
            }

            <label class="sr-only" for="email">Your email</label>
            <input
              id="email"
              type="email"
              formControlName="email"
              placeholder="Your email"
              autocomplete="email"
              class="field"
              [class.is-invalid]="showError('email')"
            />
            @if (showError('email')) {
              <p class="text-xs text-[#f2a48a]">Please enter a valid email.</p>
            }

            <label class="sr-only" for="message">Your message</label>
            <textarea
              id="message"
              rows="4"
              formControlName="message"
              placeholder="Tell me about the role or project"
              class="field resize-y"
              [class.is-invalid]="showError('message')"
            ></textarea>
            @if (showError('message')) {
              <p class="text-xs text-[#f2a48a]">Please add a message.</p>
            }

            <label class="sr-only" for="website">Leave this field empty</label>
            <input
              id="website"
              name="_honey"
              type="text"
              tabindex="-1"
              autocomplete="off"
              class="hidden"
              aria-hidden="true"
            />

            <div class="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="submit"
                [disabled]="status() === 'sending'"
                class="btn btn-paper disabled:cursor-not-allowed disabled:opacity-60"
              >
                {{ status() === 'sending' ? 'Sending' : 'Send message' }}
                <app-icon
                  [name]="status() === 'sending' ? 'loader-circle' : 'send'"
                  [sizeClass]="status() === 'sending' ? 'h-4 w-4 animate-spin' : 'h-4 w-4'"
                />
              </button>
              <p class="max-w-[16rem] text-xs text-white/45">
                Delivered by FormSubmit. First use may require email activation.
              </p>
            </div>

            @if (statusMessage()) {
              <p
                class="mt-2 text-sm"
                [class.text-accent-soft]="status() === 'success' || status() === 'sending'"
                [class.text-red-300]="status() === 'error'"
                role="status"
              >
                {{ statusMessage() }}
              </p>
            }

            @if (status() === 'error') {
              <button
                type="button"
                class="self-start text-sm font-medium text-accent-soft underline underline-offset-4"
                (click)="openMailFallback()"
              >
                Open your email app instead
              </button>
            }
          </form>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  private readonly fb = inject(FormBuilder);

  /** The address is shown large above, so the grid lists the other channels. */
  protected readonly links = CONTACT_LINKS.filter((link) => link.label !== 'Email');
  protected readonly email = PROFILE.email;
  protected readonly submitted = signal(false);
  protected readonly status = signal<FormStatus>('idle');
  protected readonly statusMessage = signal('');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(5)]],
  });

  protected showError(controlName: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || this.submitted());
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);

    if (this.form.invalid) {
      this.status.set('error');
      this.statusMessage.set('Please fill in all fields correctly.');
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();

    this.status.set('sending');
    this.statusMessage.set('Sending message.');

    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...value,
          _subject: `Portfolio enquiry from ${value.name}`,
          _honey: '',
        }),
      });

      if (!response.ok) {
        throw new Error(`FormSubmit returned HTTP ${response.status}.`);
      }

      const result: unknown = await response.json();
      if (
        typeof result !== 'object' ||
        result === null ||
        !('success' in result) ||
        (result.success !== true && result.success !== 'true')
      ) {
        throw new Error('FormSubmit did not confirm the submission.');
      }

      this.status.set('success');
      this.statusMessage.set(`Thanks ${value.name}! Your message was submitted.`);
      this.form.reset();
      this.submitted.set(false);
    } catch (error) {
      console.error('Contact form submission failed.', error);
      this.status.set('error');
      this.statusMessage.set(
        'Your message could not be submitted. Please try again or use the email app fallback.',
      );
    }
  }

  protected openMailFallback(): void {
    const value = this.form.getRawValue();
    const subject = encodeURIComponent(`Portfolio enquiry from ${value.name}`);
    const body = encodeURIComponent(`${value.message}\n\nFrom: ${value.name} (${value.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    this.statusMessage.set(`Opening your email app to contact ${PROFILE.email}.`);
  }
}
