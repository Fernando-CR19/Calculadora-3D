import { Component, input } from '@angular/core';

@Component({
  selector: 'app-list-container',
  template: `
    @if (vazia()) {
      <p class="text-on-brand text-center lg:text-start">{{ mensagemVazia() }}</p>
    } @else {
      <ul class="space-y-2">
        <ng-content />
      </ul>
    }
  `,
  host: {
    class: 'block bg-brand rounded-lg p-2',
  },
})
export class ListContainer {
  readonly vazia = input.required<boolean>();
  readonly mensagemVazia = input.required<string>();
}
