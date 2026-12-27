import { fetchImage } from '../crawl/media.js';
import { processReviewCardGrid } from './card-grid.js';

export const processMedia = processReviewCardGrid({
  columns: 5,
  fetchImage,
});
