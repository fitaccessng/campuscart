const TEMPLATE_KEY = "campuscart_template_id";
const THEME_KEY = "campuscart_theme_id";

function scopedKey(baseKey: string, vendorId?: string | null) {
  return vendorId ? `${baseKey}:${vendorId}` : baseKey;
}

function readStorage(key: string) {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage failures in privacy-restricted browsers.
  }
}

export function getDraftTemplateId() {
  return readStorage(TEMPLATE_KEY);
}

export function getDraftThemeId() {
  return readStorage(THEME_KEY);
}

export function getVendorTemplateStorageKey(vendorId?: string | null) {
  return scopedKey(TEMPLATE_KEY, vendorId);
}

export function getVendorThemeStorageKey(vendorId?: string | null) {
  return scopedKey(THEME_KEY, vendorId);
}

export function getStoredTemplateId(vendorId?: string | null) {
  return readStorage(getVendorTemplateStorageKey(vendorId)) ?? getDraftTemplateId();
}

export function getStoredThemeId(vendorId?: string | null) {
  return readStorage(getVendorThemeStorageKey(vendorId)) ?? getDraftThemeId();
}

export function persistTemplateId(templateId: string, vendorId?: string | null) {
  writeStorage(TEMPLATE_KEY, templateId);
  if (vendorId) writeStorage(getVendorTemplateStorageKey(vendorId), templateId);
}

export function persistThemeId(themeId: string, vendorId?: string | null) {
  writeStorage(THEME_KEY, themeId);
  if (vendorId) writeStorage(getVendorThemeStorageKey(vendorId), themeId);
}
