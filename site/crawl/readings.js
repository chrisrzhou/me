export const fetchImage = async (href) => {
  const [, kind, id] =
    new URL(href).pathname.match(/^\/(isbn|books)\/([^/]+)/) ?? [];

  if (!kind) {
    throw new Error('Not a valid Open Library edition link.');
  }

  const url = `https://covers.openlibrary.org/b/${kind === 'isbn' ? 'isbn' : 'olid'}/${id}-L.jpg`;
  const response = await fetch(`${url}?default=false`, { method: 'HEAD' });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return url;
};
