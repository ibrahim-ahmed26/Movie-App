import Header from "./Header";
import Search from "../components/Search";
import Movie from "./Movie";
import AppComponents from "../components/AppComponents";

export default function AppLayout() {
  return (
    <AppComponents>
      <Header />
      <Search />
      <Movie />
    </AppComponents>
  );
}
