import Search from "./components/Search";
import Header from "./layout/Header";
import Movie from "./layout/Movie";
import { MovieProvider } from "./services/context";

function App() {
  return (
    <MovieProvider>
      <div className="px-2 py-4 text-red-50 flex flex-col gap-1">
        <Header />
        <Search />
        <Movie />
      </div>
    </MovieProvider>
  );
}

export default App;
