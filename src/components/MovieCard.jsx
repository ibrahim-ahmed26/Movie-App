export default function MovieCard({ movie }) {
  const {
    Poster: poster,
    Title: title,
    Type: type,
    Year: year,
    imdbID: id,
  } = movie;
  return (
    <div className="flex">
      <img className="rounded-lg" alt={title} src={poster} />
    </div>
  );
}
// //
// Poster
// :
// "https://m.media-amazon.com/images/M/MV5BZjhlM2ZhMzUtMzU4ZC00ZjAyLWIxZmYtOWY4N2RlMWEzYTcwXkEyXkFqcGc@._V1_SX300.jpg"
// Title
// :
// "Beta Test"
// Type
// :
// "movie"
// Year
// :
// "2016"
// imdbID
// :// "tt4244162"
