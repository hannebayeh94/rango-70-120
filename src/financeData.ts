import { FINANCE_VEHICLES, RANKED_CARS, type FinanceVehicle } from './data';
import { versionsFor } from './versions';

export const variantFinanceId = (carId: string, versionId: string): string => `${carId}::${versionId}`;

/** Versiones distintas a la de referencia, para simular cualquier escalón de la gama. */
export const VARIANT_FINANCE_VEHICLES: FinanceVehicle[] = RANKED_CARS.flatMap((car) => {
  const ref = versionsFor(car).find((v) => v.reference);
  return versionsFor(car)
    .filter((v) => !v.reference)
    .map((v) => ({
      id: variantFinanceId(car.id, v.id),
      brand: car.brand,
      model: car.model,
      version: v.name,
      price: v.price,
      isExtra: false,
      note:
        `Versión ${v.name} de ${car.brand} ${car.model}. ` +
        (v.priceNote ? `${v.priceNote} ` : '') +
        `Precio de lista. La ficha técnica, el Índice Ruta y el TCO del catálogo corresponden a la versión de referencia${ref ? ` (${ref.name})` : ''}.`,
    }));
});

export const REFERENCE_FINANCE_VEHICLES: FinanceVehicle[] = RANKED_CARS.map((c) => ({
  id: c.id,
  brand: c.brand,
  model: c.model,
  version: c.version,
  price: c.listPrice,
  isExtra: false,
  note: c.listPrice > c.price ? c.promoNote : undefined,
}));

export const ALL_FINANCE_VEHICLES: FinanceVehicle[] = [...FINANCE_VEHICLES, ...VARIANT_FINANCE_VEHICLES];

export function getFinanceVehicleAny(id: string): FinanceVehicle {
  return ALL_FINANCE_VEHICLES.find((c) => c.id === id) ?? ALL_FINANCE_VEHICLES[0];
}
