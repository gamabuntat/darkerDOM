import { Title } from "@solidjs/meta";
import { Loading } from "solid-js";
import { QueryClient, QueryClientProvider } from "@tanstack/solid-query";
import { Duration } from "effect";

import { Router } from "./router";
import "./App.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Duration.toMillis("1 minute"),
      retry: false,
      refetchOnWindowFocus: false,
      structuralSharing: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        {(props) => (
          <>
            <Title>Solid App</Title>
            <Loading>{props.children}</Loading>
          </>
        )}
      </Router>
    </QueryClientProvider>
  );
}
