import "./App.css";
import movies from "./data/movies";
import MovieCard from "./component/MovieCard";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {movies.map((movie) => {
          return (
            <MovieCard
              key={movie.title}
              title={movie.title}
              year={movie.year}
              runtime={movie.runtime}
              director={movie.director}
              genres={movie.genres}
              image={movie.image}
              imdbRating={movie.imdbRating}
              imdbVotes={movie.imdbVotes}
            />
          );
        })}
      </section>
    </div>
  );
}

export default App;
