export const getOffset = (
  page: number | undefined | null,
  limit: number | undefined | null,
): { skip: number | undefined | null; take: number | undefined | null } => {
  return {
    skip: limit && page ? limit * (page - 1) : undefined,
    take: limit || undefined,
  }
}
