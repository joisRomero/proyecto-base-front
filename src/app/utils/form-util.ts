import { ConstantString } from "../constants/constantes";

export function getErrorMessage(form: any, control: string) {
  return getMsgError(form.get(control)?.errors);
}

export function getMsgError(errors: any) {
  if (!errors) {
    return null;
  }

  if (errors.required) {
    return ConstantString.DATO_REQUERIDO;
  }

  if (errors.email) {
    return ConstantString.CORREO_INVALIDO;
  }

  if (errors.minlength != null) {
    return ConstantString.MIN_CARACTERES.replace(
      '{0}',
      errors.minlength.requiredLength
    );
  }

  if (errors.maxlength != null) {
    return ConstantString.MAX_CARACTERES.replace(
      '{0}',
      errors.maxlength.requiredLength
    );
  }

  if (errors.pattern != null) {
    return ConstantString.FORMATO_INVALIDO;
  }

  if (errors.min != null) {
    return ConstantString.MINIMO_VALIDO.replace('{0}', errors.min.min);
  }

  if (errors.max != null) {
    return ConstantString.MAXIMO_VALIDO.replace('{0}', errors.max.max);
  }

  if (errors.matDatepickerMin?.min?._d) {
    return ConstantString.MINIMO_VALIDO.replace(
      '{0}',
      dateToString(errors.matDatepickerMin.min._d)
    );
  }

  if (errors.matDatepickerMax?.max?._d) {
    return ConstantString.MAXIMO_VALIDO.replace(
      '{0}',
      dateToString(errors.matDatepickerMax.max._d)
    );
  }

  return null;
}

export function base64ToString(base64EncodedData: string): string {
  return decodeURIComponent(atob(base64EncodedData));
}

export function dateToString(date: Date) {
  return (
    date.getDate() +
    '/' +
    (date.getMonth() + 1).toString() +
    '/' +
    date.getFullYear()
  );
}

export function toDateOnly(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export class Util {
  static getSeverity(status: string): string {
    switch (status) {
      case 'Activo':
        return 'success';
      case 'Inactivo':
        return 'danger';
      case 'Sistema':
        return 'info';
      default:
        return 'secondary';
    }
  }
}
