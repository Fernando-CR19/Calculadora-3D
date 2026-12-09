import { Component, computed, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';

@Component({
  selector: 'app-field-wrapper',
  template: `
    <label class="flex flex-col gap-1">
      {{ label() }}
      <ng-content />
    </label>

    @if (fieldState().touched() && fieldState().invalid()) {
      @for (error of fieldState().errors(); track error.kind) {
        <span class="text-error">{{ error.message }}</span>
      }
    }
  `,
  host: {
    class: 'flex flex-col gap-1',
  },
})
export class FieldWrapper {
  readonly label = input.required<string>();
  readonly field = input.required<FieldTree<unknown>>();

  protected readonly fieldState = computed(() => this.field()());
}
