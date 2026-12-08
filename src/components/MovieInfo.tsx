import { mainMovie } from "../data/movies";
import type { AgeRating } from "../types";

// 상영 시간 148 → "2시간 28분"
function formatRunningTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}시간 ${m}분`;
}

// 등급별 배지 색
function getAgeColor(age: AgeRating): string {
  if (age === "19+") return "bg-red-500";
  if (age === "15+") return "bg-orange-500";
  if (age === "12+") return "bg-yellow-500";
  return "bg-green-500";
}

export default function MovieInfo() {
  return (
    <section
      id="intro"
      className="flex gap-6 rounded-2xl bg-white p-6 shadow-sm"
    >
      {/* 포스터 */}
      <div className="flex h-60 w-44 items-center justify-center rounded-xl bg-stone-200 text-6xl">
        <img
          src="/images/poster-main.webp"
          alt={mainMovie.title}
          className="h-60 w-44 rounded-xl object-cover"
        />
      </div>

      {/* 기본 정보 */}
      <div>
        <span
          className={`rounded px-2 py-1 text-sm font-bold text-white ${getAgeColor(mainMovie.ageRating)}`}
        >
          {mainMovie.ageRating}
        </span>
        <h2 className="mt-3 text-3xl font-bold">{mainMovie.title}</h2>
        <p className="mt-2 text-stone-500">
          {mainMovie.genre} · {formatRunningTime(mainMovie.runningtime)} ·{" "}
          {mainMovie.releaseDate} 개봉
        </p>
        <button
          className={`mt-4 rounded-xl px-5 py-2 font-semibold text-white ${
            mainMovie.status === "상영중"
              ? "bg-red-600 hover:bg-red-500"
              : "bg-stone-400"
          }`}
        >
          {mainMovie.status === "상영중" ? "예매하기" : mainMovie.status}
        </button>
      </div>
    </section>
  );
}
