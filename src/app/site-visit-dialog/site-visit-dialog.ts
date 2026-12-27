import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
  ViewChild,
  inject,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorNotificationService } from '../shared/error-notification.service';

@Component({
  selector: 'app-site-visit-dialog',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './site-visit-dialog.html',
  styleUrl: './site-visit-dialog.css',
})
export class SiteVisitDialog implements OnInit, AfterViewInit {
  private readonly errorNotifications = inject(ErrorNotificationService);
  @Input({ required: true }) locations: readonly string[] = [];
  @Input({ required: true }) selectedLocation = '';
  @Input() selectedRequirement = '';
  @Output() readonly cancelled = new EventEmitter<void>();
  @Output() readonly submitted = new EventEmitter<void>();
  @ViewChild('dialogPanel') private dialogPanel?: ElementRef<HTMLElement>;
  @ViewChild('nameField') private nameField?: ElementRef<HTMLInputElement>;

  protected readonly form = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.maxLength(100),
      Validators.pattern(/\S/),
    ]),
    age: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(120),
    ]),
    location: new FormControl('', Validators.required),
    otherLocation: new FormControl('', [
      Validators.maxLength(100),
      Validators.pattern(/^(?:\s*\S.*)?$/),
    ]),
    requirement: new FormControl('', [
      Validators.required,
      Validators.maxLength(1000),
      Validators.pattern(/\S/),
    ]),
    phone: new FormControl('', [
      Validators.required,
      Validators.maxLength(20),
      Validators.pattern(/^\+?[0-9][0-9\s()-]{7,18}$/),
    ]),
  });

  ngOnInit(): void {
    this.form.controls.location.setValue(this.selectedLocation);
    this.form.controls.requirement.setValue(this.selectedRequirement);
    this.updateOtherLocationValidator();
  }

  protected onLocationChange(): void {
    this.updateOtherLocationValidator();
  }

  private updateOtherLocationValidator(): void {
    const otherLocation = this.form.controls.otherLocation;
    if (this.form.controls.location.value === 'Others') {
      otherLocation.setValidators([
        Validators.required,
        Validators.maxLength(100),
        Validators.pattern(/\S/),
      ]);
    } else {
      otherLocation.setValidators([
        Validators.maxLength(100),
        Validators.pattern(/^(?:\s*\S.*)?$/),
      ]);
      otherLocation.setValue('');
    }
    otherLocation.updateValueAndValidity();
  }

  ngAfterViewInit(): void {
    if (typeof window !== 'undefined') {
      this.nameField?.nativeElement.focus();
    }
  }

  @HostListener('document:keydown.escape')
  protected handleEscape(): void {
    this.cancelled.emit();
  }

  protected trapFocus(event: KeyboardEvent): void {
    if (event.key !== 'Tab') {
      return;
    }

    const focusableElements = this.dialogPanel?.nativeElement.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
    );
    const firstElement = focusableElements?.item(0);
    const lastElement = focusableElements?.item(focusableElements.length - 1);

    if (!firstElement || !lastElement) {
      return;
    }

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  protected submitRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, age, location, otherLocation, requirement, phone } = this.form.getRawValue();
    const locationName =
      location === 'Others' ? otherLocation?.trim() : location;

    if (age === null) {
      this.form.controls.age.markAsTouched();
      return;
    }

    const message = [
      'Hello InvisShield, I would like to request a free measurement and quotation.',
      `Name: ${name?.trim()}`,
      `Age: ${age}`,
      `Location: ${locationName}`,
      `Requirement: ${requirement?.trim()}`,
      `Phone number: ${phone?.trim()}`,
    ].join('\n');
    const whatsappUrl = `https://wa.me/917396203369?text=${encodeURIComponent(message)}`;

    if (typeof window !== 'undefined') {
      try {
        const opened = window.open(whatsappUrl, '_blank');
        if (!opened) {
          this.errorNotifications.show('WhatsApp did not open. Allow pop-ups or use the phone link.');
          return;
        }
        opened.opener = null;
      } catch {
        this.errorNotifications.show('Unable to open WhatsApp. Please try again or call us.');
        return;
      }
    }

    this.submitted.emit();
  }
}
