export const stringCleaner = (s: string) => s.replace(/\s+/g, "")
export const stringNullableCleaner = (s?: string) => (s ? s.replace(/\s+/g, "") : s)
export const numberCleaner =
  (minVal: number = 1) =>
  (n: string | null) =>
    n && Number(n) !== 0 ? +n : minVal
