import { Review } from './review.model.js';

export async function createReview(userId: string, requestId: string, payload: unknown) {
  return Review.create({
    userId,
    requestId,
    ...(payload as object)
  });
}
