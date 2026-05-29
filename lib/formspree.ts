export function resolveFormspreeEndpoint(value?: string | null) {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('https://formspree.io/')) {
    return trimmed;
  }

  return `https://formspree.io/f/${trimmed}`;
}

export function isFormspreeConfigured(value?: string | null) {
  return Boolean(resolveFormspreeEndpoint(value));
}
