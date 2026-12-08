import { movies } from "../data/movies";

export default function RecommendedMovies() {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold">이런 영화는 어때요?</h3>
      <div className="mt-4 grid grid-cols-3 gap-4">
        {/* 추천 1 */}
        <div className="rounded-xl bg-stone-100 p-4">
          <div className="text-4xl">
            <img
              src="/images/poster-side1.jpg"
              className="aspect-[2/3] w-full rounded-xl object-cover"
            />
          </div>
          <p className="mt-2 font-bold">{movies[1].title}</p>
          <p className="text-sm text-stone-500">
            {movies[1].genre} · {movies[1].ageRating}
          </p>
        </div>
        {/* 추천 2 */}
        <div className="rounded-xl bg-stone-100 p-4">
          <div className="text-4xl">
            {" "}
            <img
              src="/images/poster-side2.webp"
              className="aspect-[2/3] w-full rounded-xl object-cover"
            />
          </div>
          <p className="mt-2 font-bold">{movies[2].title}</p>
          <p className="text-sm text-stone-500">
            {movies[2].genre} · {movies[2].ageRating}
          </p>
        </div>
        {/* 추천 3 */}
        <div className="rounded-xl bg-stone-100 p-4">
          <div className="text-4xl">
            {" "}
            <img
              src="/images/poster-side3.jpeg"
              className="aspect-[2/3] w-full rounded-xl object-cover"
            />
          </div>
          <p className="mt-2 font-bold">{movies[3].title}</p>
          <p className="text-sm text-stone-500">
            {movies[3].genre} · {movies[3].ageRating}
          </p>
        </div>
      </div>
    </section>
  );
}
