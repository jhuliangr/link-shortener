import { nanoid } from "nanoid";

export function generateShortCode(): string {
  return nanoid(8);
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}
