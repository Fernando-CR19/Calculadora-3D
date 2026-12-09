import { Component, computed, input } from '@angular/core';
import { ButtonVariant } from '../types';

@Component({
  selector: 'button[app-button]',
  template: '<ng-content></ng-content>',
  host: {
    class:
      'cursor-pointer p-2 rounded-lg lg:px-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-on-page focus-visible:ring-offset-page',
    '[class]': 'variantClasses()',
  },
})
export class Button {
  readonly variant = input<ButtonVariant>('default');

  protected readonly variantClasses = computed(() =>
    this.variant() === 'default' ? 'bg-button text-on-button' : 'bg-error text-on-error',
  );
}
