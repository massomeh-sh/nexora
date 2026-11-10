export function phoneNumberFormatter(phone: string | null) {
  if (!phone) return;
  return phone?.replace(/^\+98/, "0");
}
