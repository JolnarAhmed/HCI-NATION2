export const today = () =>
  new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

export const daysUntil = (iso) =>
  Math.max(0, Math.ceil((new Date(iso) - new Date()) / 864e5));

export const wordCount = (text) => {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
};

export const readAsDataURL = (file) =>
  new Promise((resolve) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.readAsDataURL(file);
  });
