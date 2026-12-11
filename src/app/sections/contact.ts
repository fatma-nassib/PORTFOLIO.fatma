import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CONTACT_FORM_ENDPOINT, CONTACT_LINKS, PROFILE } from '../data/portfolio.data';
import { Icon, IconName } from '../shared/icon';
import { Stagger } from '../shared/stagger.directive';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Icon, Stagger],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="page-section">
      <div class="panel-ink relative overflow-hidden rounded-[32px] px-6 py-12 sm:px-10 md:px-14 md:py-16">

        <div class="relative grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div class="flex flex-col gap-8 lg:col-span-6">
            <p class="eyebrow flex items-center gap-3 text-white/60">
              <span class="text-accent-soft">(07)</span> Contact
            </p>
            <h2 class="screamer text-[clamp(48px,7vw,96px)]" aria-label="Let’s build something useful.">
              <span aria-hidden="true">
                Let’s build something
                <span class="word-swap relative inline-block overflow-hidden pb-[0.08em] align-bottom">
                  @for (w of [word()]; track w) {
                    <span class="word-swap-in inline-block italic text-accent-soft">{{ w }}.</span>
                  }
                </span>
              </span>
            </h2>
            <p class="max-w-md leading-relaxed text-white/70">
              Open to graduate roles in software development, cybersecurity and networking,
              and to project enquiries.
            </p>

            <!-- Local time, with a cheeky guess at what I'm up to. -->
            <div class="flex flex-wrap items-center gap-3 text-sm">
              <span class="mono inline-flex items-center gap-2 text-[12px] uppercase tracking-wide text-panel-fg">
                <span class="relative flex h-2 w-2" aria-hidden="true">
                  <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-soft opacity-60"></span>
                  <span class="relative inline-flex h-2 w-2 rounded-full bg-accent-soft"></span>
                </span>
                {{ time() }} in Dar es Salaam
              </span>
              <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1.5 pl-2 pr-3.5 text-white/75">
                <span class="grid h-6 w-6 place-items-center rounded-full bg-accent-soft/15 text-accent-soft">
                  <app-icon [name]="doing().icon" sizeClass="float-y h-3.5 w-3.5" />
                </span>
                {{ doing().text }}
              </span>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <button
                type="button"
                (click)="copyEmail()"
                class="group relative w-fit break-all text-left text-[clamp(18px,2vw,24px)] font-medium tracking-[-0.01em] text-panel-fg transition-colors hover:text-accent-soft"
                [attr.aria-label]="'Copy ' + email"
              >
                <span class="link-draw">{{ email }}</span>
                <span
                  class="mono pointer-events-none absolute -top-8 left-0 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[10px] uppercase text-panel transition-[opacity,transform] duration-300"
                  [class.opacity-0]="!copied()"
                  [class.translate-y-2]="!copied()"
                  aria-hidden="true"
                ><app-icon name="check" sizeClass="h-3 w-3" /> Copied</span>
              </button>
              <button
                type="button"
                (click)="copyEmail()"
                class="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-accent-soft hover:text-accent-soft"
                [title]="copied() ? 'Copied' : 'Copy email'"
                aria-label="Copy email address"
              >
                @if (copied()) {
                  <app-icon name="check" sizeClass="pop-in h-4 w-4 text-accent-soft" />
                } @else {
                  <app-icon name="copy" sizeClass="h-4 w-4" />
                }
              </button>
              <span class="sr-only" role="status">{{ copied() ? 'Email address copied' : '' }}</span>
              <a
                [href]="'mailto:' + email"
                class="group/mail inline-flex h-9 items-center gap-2 rounded-full border border-white/20 px-3.5 text-[13px] text-white/70 transition-colors hover:border-accent-soft hover:text-accent-soft"
              >
                <app-icon name="envelope" sizeClass="h-4 w-4 transition-transform duration-300 group-hover/mail:-rotate-12" />
                Open mail
              </a>
            </div>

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
                    <app-icon [name]="link.icon" sizeClass="wiggle h-4 w-4 shrink-0 text-accent-soft" />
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
            <p class="mono mb-3 text-[11px] uppercase text-white/50">Or send a message. What’s it about?</p>
            <div class="mb-3 flex flex-wrap gap-2" role="group" aria-label="Message topic">
              @for (t of topics; track t.label) {
                <button
                  type="button"
                  (click)="topic.set(t.label)"
                  class="chip group/chip inline-flex items-center gap-2 rounded-full border py-1.5 pl-3 pr-3.5 text-[13px] transition-[background-color,border-color,color,transform] duration-300 active:scale-95"
                  [class.border-accent-soft]="topic() === t.label"
                  [class.bg-accent-soft]="topic() === t.label"
                  [class.text-panel]="topic() === t.label"
                  [class.border-white/20]="topic() !== t.label"
                  [class.text-white/75]="topic() !== t.label"
                  [attr.aria-pressed]="topic() === t.label"
                >
                  <app-icon [name]="t.icon" [sizeClass]="'chip-icon h-4 w-4 ' + t.motion" />
                  {{ t.label }}
                </button>
              }
            </div>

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
              [placeholder]="placeholder()"
              class="field resize-y"
              [class.is-invalid]="showError('message')"
              (input)="length.set(form.controls.message.value.length)"
            ></textarea>
            <p class="mono -mt-1 self-end text-[10px] text-white/40" aria-hidden="true">
              {{ length() === 0 ? 'blank page energy' : length() + ' characters' + (length() > 280 ? ' · a whole novel, love it' : '') }}
            </p>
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
                {{ status() === 'sending' ? 'Sending' : status() === 'success' ? 'Sent' : 'Send message' }}
                <span class="send-icon inline-flex" [class.is-flying]="status() === 'sending'" [class.is-sent]="status() === 'success'">
                  <app-icon name="send" sizeClass="h-4 w-4" />
                </span>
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

  /** The last word of the headline cycles through these. */
  private readonly words = ['useful', 'secure', 'fun', 'together'];
  private readonly wordIndex = signal(0);
  protected readonly word = computed(() => this.words[this.wordIndex()]);

  protected readonly topics = [
    { label: 'A graduate role', icon: 'briefcase', motion: 'chip-hop', hint: 'Tell me about the role and the team' },
    { label: 'A project', icon: 'wrench', motion: 'chip-twist', hint: 'What are we building?' },
    { label: 'Just saying hi', icon: 'hand', motion: 'chip-wave', hint: 'Hi back! What’s on your mind?' },
  ] as const satisfies readonly { label: string; icon: IconName; motion: string; hint: string }[];
  protected readonly topic = signal('');
  protected readonly placeholder = computed(
    () => this.topics.find((t) => t.label === this.topic())?.hint ?? 'Tell me about the role or project',
  );
  protected readonly length = signal(0);
  protected readonly copied = signal(false);

  private readonly now = signal(new Date());
  private readonly clock = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Dar_es_Salaam',
    hour: '2-digit',
    minute: '2-digit',
  });
  protected readonly time = computed(() => this.clock.format(this.now()));
  /** A playful guess at what I'm doing, from the hour in Dar es Salaam. */
  protected readonly doing = computed((): { text: string; icon: IconName } => {
    const hour = Number(this.time().slice(0, 2));
    if (hour < 6) return { text: 'Probably asleep (or one more chapter)', icon: 'moon-star' };
    if (hour < 9) return { text: 'Probably waiting for the coffee to kick in', icon: 'coffee' };
    if (hour < 17) return { text: 'Probably writing code', icon: 'code' };
    if (hour < 20) return { text: 'Probably out on my bike', icon: 'bike' };
    return { text: 'Probably lost in a novel', icon: 'book-open' };
  });

  constructor() {
    const view = typeof window === 'undefined' ? null : window;
    if (!view) {
      return;
    }
    const clockTimer = view.setInterval(() => this.now.set(new Date()), 30_000);
    const still = view.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wordTimer = still
      ? undefined
      : view.setInterval(() => this.wordIndex.update((i) => (i + 1) % this.words.length), 2600);
    inject(DestroyRef).onDestroy(() => {
      view.clearInterval(clockTimer);
      if (wordTimer !== undefined) view.clearInterval(wordTimer);
    });
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      window.location.href = `mailto:${this.email}`;
    }
  }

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
          _subject: `Portfolio enquiry${this.topic() ? ` (${this.topic()})` : ''} from ${value.name}`,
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
      this.topic.set('');
      this.length.set(0);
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
