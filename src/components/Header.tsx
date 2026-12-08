export default function Header() {
  return (
    <header className="bg-black px-6 py-5 text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <div>
          <p className="text-sm font-semibold tracking-widest text-red-500">
            MOVIE PICK
          </p>
          <h1 className="text-2xl font-bold">영화 추천</h1>
        </div>
        <nav className="flex gap-6 text-sm font-semibold text-gray-400">
          <a href="#intro">소개</a>
          <a href="#cast">출연진</a>
          <a href="#review">리뷰</a>
        </nav>
      </div>
    </header>
  );
}
