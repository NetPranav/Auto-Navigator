export function isNumeric(val) {
  return typeof val !== 'object' && !isNaN(parseFloat(val)) && isFinite(val);
}

export function isValidUrl(str) {
  if (typeof str !== 'string') return false;
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}