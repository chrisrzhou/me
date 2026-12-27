import { fetchImage } from '../crawl/readings.js';
import { processReviewCardGrid } from './card-grid.js';

export const processReadings = processReviewCardGrid({
  columns: 5,
  fetchImage,
});
