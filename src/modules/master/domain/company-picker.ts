import { CompanyRecord } from '../../../types/domain.types';

/**
 * Ordena la lista de empresas para la pantalla de selección del rol MASTER:
 * por defecto, luego activas, luego suspendidas; dentro de cada grupo por nombre.
 */
export function sortCompaniesForPicker(companies: CompanyRecord[]): CompanyRecord[] {
  return [...companies].sort((a, b) => {
    if (a.isDefault !== b.isDefault) {
      return a.isDefault ? -1 : 1;
    }
    const aIsActive = a.status === 'ACTIVE';
    const bIsActive = b.status === 'ACTIVE';
    if (aIsActive !== bIsActive) {
      return aIsActive ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });
}
