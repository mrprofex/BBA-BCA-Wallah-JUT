export class FormError extends Error {}

function label(key: string, override?: string): string {
  return override ?? key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
}

export function text(
  formData: FormData,
  key: string,
  options: { required?: boolean; max?: number; label?: string } = {},
): string | null {
  const raw = formData.get(key);
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value) {
    if (options.required) {
      throw new FormError(`${label(key, options.label)} is required.`);
    }
    return null;
  }
  if (options.max && value.length > options.max) {
    throw new FormError(
      `${label(key, options.label)} must be ${options.max} characters or fewer.`,
    );
  }
  return value;
}

export function choice<T extends string>(
  formData: FormData,
  key: string,
  allowed: readonly T[],
  labelText: string,
): T {
  const raw = formData.get(key);
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!allowed.includes(value as T)) {
    throw new FormError(`Choose a valid ${labelText}.`);
  }
  return value as T;
}

export function integer(
  formData: FormData,
  key: string,
  options: { min: number; max: number; label: string },
): number {
  const raw = formData.get(key);
  const value = Number(typeof raw === "string" ? raw.trim() : "");
  if (!Number.isInteger(value) || value < options.min || value > options.max) {
    throw new FormError(
      `${options.label} must be between ${options.min} and ${options.max}.`,
    );
  }
  return value;
}

export function date(
  formData: FormData,
  key: string,
  labelText: string,
): Date | null {
  const raw = formData.get(key);
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value) return null;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime())) {
    throw new FormError(`Enter a valid ${labelText}.`);
  }
  return parsed;
}

export function flag(formData: FormData, key: string): boolean {
  const raw = formData.get(key);
  return raw === "on" || raw === "true" || raw === "1";
}

export function id(formData: FormData, key = "id"): bigint {
  const raw = formData.get(key);
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!/^\d+$/.test(value)) {
    throw new FormError("Invalid record identifier.");
  }
  return BigInt(value);
}

export function messageOf(error: unknown): string {
  if (error instanceof FormError) return error.message;
  const code = (error as { code?: string })?.code;
  if (code === "P2002") {
    return "A record with the same unique value already exists.";
  }
  if (code === "P2003") {
    return "This record is still referenced by other records.";
  }
  if (code === "P2025") {
    return "The record no longer exists.";
  }
  return "Something went wrong while saving. Please try again.";
}