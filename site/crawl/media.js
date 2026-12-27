export const fetchImage = async (href) => {
  const id = new URL(href).pathname.match(/\/title\/(tt\d+)/)?.[1];

  if (!id) {
    throw new Error('Not a valid IMDb title link.');
  }

  const response = await fetch(
    `https://v2.sg.media-imdb.com/suggestion/t/${id}.json`,
  );

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const { d = [] } = await response.json();
  const url = d.find((entry) => entry.id === id)?.i?.imageUrl;

  if (!url) {
    throw new Error('No image in IMDb response.');
  }

  return url.replace(/\._V1_.*\.jpg$/, `._V1_SX400.jpg`);
};
