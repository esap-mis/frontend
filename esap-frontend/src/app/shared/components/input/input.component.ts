import { Component, forwardRef, input, output } from '@angular/core';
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
        class="input-field"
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
      .input-error {
        font-size: 0.7rem;
        color: #dc2626;
        font-weight: 500;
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

  writeValue(val: string): void {
    // value is driven by [value] binding from parent form state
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
