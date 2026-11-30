export type SearchParams = Record<
  string,
  string | string[] | undefined
>;

export function getParam(
  params: SearchParams,
  key: string,
): string | undefined {
  const value = params[key];
  if (Array.isArray(value)) return value[0];
  return value;
}