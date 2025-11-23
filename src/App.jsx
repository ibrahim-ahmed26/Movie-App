import AppLayout from "./layout/AppLayout";
import { MovieProvider } from "./services/context";

function App() {
  return (
    <MovieProvider>
      <AppLayout />
    </MovieProvider>
  );
}

export default App;
