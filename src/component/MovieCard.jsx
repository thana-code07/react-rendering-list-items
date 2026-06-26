function MovieCard(props) {
  const {
    title,
    year,
    runtime,
    director,
    image,
    genres,
    imdbRating,
    imdbVotes,
  } = props;
  return (
    <div className="movie-card" style={{ display: "flex" }}>
      <img
        src={image}
        alt={`${title} image`}
        style={{ width: "200px", height: "200px" }}
      />
      <div>
        <p>Title: {title}</p>
        <p>Year: {year}</p>
        <p>Runtime: {runtime}</p>
        <p>Director: {director}</p>
        <p>Genres: {genres}</p>
        <p>IMDB rating: {imdbRating}</p>
        <p>IMDB votes: {imdbVotes}</p>
      </div>
    </div>
  );
}

export default MovieCard;
