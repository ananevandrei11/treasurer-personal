export const isPopulatedObject = <T extends object>(
  value: T | null | undefined | number,
): value is T => {
  return typeof value === 'object' && value !== null
}

export const isPopulatedArray = <T extends object>(
  value: (T | number)[] | null | undefined,
): value is T[] => {
  return Array.isArray(value) && value.every((item) => typeof item === 'object' && item !== null)
}
