import { Observable } from 'rxjs';

export interface ConfirmModalData {
  titulo: string;
  mensagem: string;
  acaoConfirmar: () => Observable<unknown>;
  textoConfirmar?: string;
  textoProcessando?: string;
  variantConfirmar?: 'error' | 'default';
}
