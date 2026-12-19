import { Component, computed, forwardRef, input, output } from '@angular/core';
import { NgIf } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [NgIf],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="input-wrapper">
      <label *ngIf="label()" class="input-label">{{ label() }}</label>
      <input
        [class]="inputClasses()"
        [type]="type()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [required]="required()"
        [value]="value()"
        (input)="onInput($event)"
        (blur)="onTouched()"
      />
      <span *ngIf="error()" class="input-error">{{ error() }}</span>
    </div>
  `,
  styles: [
    `
      .input-wrapper {
        display: flex;
        flex-direction: column;
        gap: 6px;
        width: 100%;
      }
      .input-label {
        font-size: 0.875rem;
        font-weight: 500;
        color: #374151;
      }
      .input-error {
        font-size: 0.75rem;
        color: #dc2626;
      }
    `,
  ],
})
export class InputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly placeholder = input('');
  readonly type = input<'text' | 'email' | 'password' | 'number' | 'date' | 'time'>('text');
  readonly required = input(false);
  readonly disabled = input(false);
  readonly error = input('');
  readonly value = input<string>('');
  readonly valueChange = output<string>();

  private onChange = (val: string) => {};
  onTouched = () => {};

  readonly inputClasses = computed(() => {
    const base =
      'block w-full px-3 py-2 text-sm text-gray-900 rounded-lg placeholder-gray-500 transition-colors disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed';
    const invalid = this.error() ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-esap-red focus:border-transparent';
    return `${base} border ${invalid}`;
  });

  writeValue(val: string): void {
    // value is an input; parent controls the binding via formControlName
  }

  registerOnChange(fn: (val: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    // disabled is controlled via input binding
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const val = target.value;
    this.onChange(val);
    this.valueChange.emit(val);
  }
}
