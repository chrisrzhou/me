import { fetchImage } from '../crawl/readings.js';
import { processCardList } from './card-list.js';

export const processReadings = processCardList({
  columns: 5,
  fetchImage,
});
