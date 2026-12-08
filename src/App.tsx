import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";

export default function App() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      <Header />
      <main className="mx-auto flex max-w-5xl flex-col gap-6 p-6">
        <MovieInfo />
        <Synopsis />
        <CastList />
        <ReviewList />
        <RecommendedMovies />
      </main>
    </div>
  );
}
