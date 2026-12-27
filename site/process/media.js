import { fetchImage } from '../crawl/media.js';
import { processCardList } from './card-list.js';

export const processMedia = processCardList({
  columns: 5,
  fetchImage,
});
