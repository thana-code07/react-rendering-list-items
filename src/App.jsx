import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1>Movie List Section</h1>
        {movies.map((movie, key) => (
          <div className="movie-card" key={key}>
            <img src={movie.image} alt={movie.title} />
            <div className="movie-details">
              <p>Title: {movie.title}</p>
              <p>Year: {movie.year}</p>
              <p>Runtime: {movie.runtime}</p>
              <p>Director: {movie.director}</p>
              <p className="genres-row">
                Genres:{" "}
                {movie.genres.map((genre) => (
                  <span className="genre-tag" key={genre}>
                    {genre}
                  </span>
                ))}
              </p>
              <p>IMDB Ratings: {movie.imdbRating}</p>
              <p>IMDB Votes: {movie.imdbVotes}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
