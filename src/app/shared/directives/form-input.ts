import { Directive } from '@angular/core';

@Directive({
  selector: 'input[app-form-input], select[app-form-input]',
  host: {
    class:
      'border border-on-page rounded-lg p-1 bg-input text-on-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-on-page focus-visible:ring-offset-page disabled:opacity-50 disabled:cursor-not-allowed',
  },
})
export class FormInput {}
