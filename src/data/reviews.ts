/**
 * Customer reviews.
 *
 * Only add reviews that real customers actually wrote, with their permission.
 * The homepage section stays hidden while this list is empty and appears on its
 * own as soon as there is something to show.
 */

export interface Review {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  productSlug: string;
}

export const reviews: Review[] = [];
