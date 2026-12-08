import { mainReview } from "../data/movies";
import type { Review } from "../types";

// 리뷰 목록 → 평균 별점
function getAverageRating(reviews: Review[]): number {
  let total = 0;
  for (const r of reviews) {
    total = total + r.rating;
  }
  return reviews.length === 0 ? 0 : total / reviews.length;
}

export default function ReviewList() {
  return (
    <section id="review" className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold">
        관람객 리뷰{" "}
        <span className="text-red-500">
          ★ {getAverageRating(mainReview).toFixed(1)}
        </span>
      </h3>

      {/* 리뷰 1 */}
      <div className="mt-4 border-b pb-3">
        <p className="font-bold">
          {mainReview[0].author} · ★ {mainReview[0].rating}
        </p>
        <p className="text-stone-600">{mainReview[0].comment}</p>
      </div>
      {/* 리뷰 2 */}
      <div className="mt-4 border-b pb-3">
        <p className="font-bold">
          {mainReview[1].author} · ★ {mainReview[1].rating}
        </p>
        <p className="text-stone-600">{mainReview[1].comment}</p>
      </div>
      {/* 리뷰 3 */}
      <div className="mt-4">
        <p className="font-bold">
          {mainReview[2].author} · ★ {mainReview[2].rating}
        </p>
        <p className="text-stone-600">{mainReview[2].comment}</p>
      </div>
    </section>
  );
}
