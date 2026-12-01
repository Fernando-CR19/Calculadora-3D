import { Component, computed, input } from '@angular/core';
import { IconType, NgIcon } from '@ng-icons/core';

@Component({
  selector: 'button[app-icon-button]',
  template: '<ng-icon [name]="icon()" size="28"/>',
  host: {
    class:
      'cursor-pointer flex items-center p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ',
    '[class]': 'variantClasses()',
    type: 'button',
    '[attr.aria-label]': 'ariaLabel()',
  },
  imports: [NgIcon],
})
export class IconButton {
  readonly icon = input.required<IconType>();
  readonly ariaLabel = input.required<string>({ alias: 'aria-label' });
  readonly variant = input<'brand' | 'surface'>('brand');

  protected readonly variantClasses = computed(() =>
    this.variant() === 'brand'
      ? 'focus-visible:ring-on-brand focus-visible:ring-offset-brand'
      : 'focus-visible:ring-on-surface focus-visible:ring-offset-surface',
  );
}
