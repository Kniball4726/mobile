/**
 * Aplica mezcla incremental por `_id` manteniendo el orden previo e
 * incorporando altas/actualizaciones del delta `updatedSince`.
 */
export function mergeById<T extends { _id: string; isActive?: boolean }>(
  existing: T[],
  incoming: T[],
  removeInactive = false,
): T[] {
  if (incoming.length === 0) return existing;
  const map = new Map<string, T>();
  for (const item of existing) {
    map.set(item._id, item);
  }
  for (const item of incoming) {
    if (removeInactive && item.isActive === false) {
      map.delete(item._id);
    } else {
      map.set(item._id, item);
    }
  }
  return Array.from(map.values());
}
