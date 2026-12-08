import { mainCast } from "../data/movies";

export default function CastList() {
  return (
    <section id="cast" className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold">출연진</h3>
      <div className="mt-4 grid grid-cols-3 gap-4">
        {/* 배우 1 */}
        <div className="rounded-xl bg-stone-100 p-4 text-center">
          <div className="text-4xl">👤</div>
          <p className="mt-2 font-bold">{mainCast[0].name}</p>
          <p className="text-sm text-stone-500">{mainCast[0].role}</p>
        </div>
        {/* 배우 2 */}
        <div className="rounded-xl bg-stone-100 p-4 text-center">
          <div className="text-4xl">👤</div>
          <p className="mt-2 font-bold">{mainCast[1].name}</p>
          <p className="text-sm text-stone-500">{mainCast[1].role}</p>
        </div>
        {/* 배우 3 */}
        <div className="rounded-xl bg-stone-100 p-4 text-center">
          <div className="text-4xl">👤</div>
          <p className="mt-2 font-bold">{mainCast[2].name}</p>
          <p className="text-sm text-stone-500">{mainCast[2].role}</p>
        </div>
      </div>
    </section>
  );
}
