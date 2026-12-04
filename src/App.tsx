import { Errored, Loading } from "solid-js";
// import { QueryClient, QueryClientProvider } from "@tanstack/solid-query";
// import { Duration } from "effect";

import { Router } from "./router";
import "./App.css";

// const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       staleTime: Duration.toMillis("1 minute"),
//       retry: false,
//       refetchOnWindowFocus: false,
//       structuralSharing: false,
//     },
//   },
// });

export default function App() {
  return (
    <Router>
      {(props) => (
        <Errored fallback={() => "ERROR!"}>
          <Loading>{props.children}</Loading>
        </Errored>
      )}
    </Router>
  );
}
