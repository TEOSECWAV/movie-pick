import { mainMovie } from "../data/movies";

export default function Synopsis() {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold">줄거리</h3>
      <p className="mt-3 leading-relaxed text-stone-600">{mainMovie.summary}</p>
    </section>
  );
}
