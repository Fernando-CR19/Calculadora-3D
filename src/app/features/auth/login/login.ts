import { Component, effect, signal, WritableSignal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { extractHttpErrorMessage } from '../../../core/utils/http-error-util';
import { Button } from '../../../shared/components/button';
import { FormInput } from '../../../shared/directives/form-input';
import { FieldWrapper } from '../../../shared/components/field-wrapper';

@Component({
  imports: [FormField, RouterLink, Button, FormInput, FieldWrapper],
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  protected readonly anoAtual: number = new Date().getFullYear();
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly successMessage: WritableSignal<string> = signal('');

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {
    const message =
      (this.router.currentNavigation()?.extras.state?.['successMessage'] as string) ?? '';
    this.successMessage.set(message);

    effect((onCleanup) => {
      if (this.successMessage()) {
        const timeoutId = setTimeout(() => {
          this.successMessage.set('');
        }, 4000);

        onCleanup(() => clearTimeout(timeoutId));
      }
    });
  }

  private readonly loginModel = signal({
    nomeUsuario: '',
    senha: '',
  });

  protected readonly loginForm = form(this.loginModel, (path) => {
    required(path.nomeUsuario, { message: 'Nome de usuário é obrigatório.' });
    required(path.senha, { message: 'Senha é obrigatória.' });
  });

  protected onSubmit() {
    if (this.loginForm().valid()) {
      this.successMessage.set('');
      this.errorMessage.set('');

      const payload = this.loginModel();
      this.authService.authenticate(payload).subscribe({
        next: () => {
          this.router.navigate(['/app']);
        },
        error: (errorResponse) => {
          this.errorMessage.set(
            extractHttpErrorMessage(errorResponse, 'Erro inesperado ao fazer login.'),
          );
        },
      });
    }
  }
}
