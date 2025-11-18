import { QueryProvider } from "./providers/query";
import { AppRouter } from "./providers/router";

const App = () => {
  return (
    <QueryProvider>
      <AppRouter />
    </QueryProvider>
  );
};

export default App;
