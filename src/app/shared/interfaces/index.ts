import { Observable } from 'rxjs';
import { ButtonVariant } from '../types';

export interface ConfirmModalData {
  titulo: string;
  mensagem: string;
  acaoConfirmar: () => Observable<unknown>;
  textoConfirmar?: string;
  textoProcessando?: string;
  variantConfirmar?: ButtonVariant;
}
