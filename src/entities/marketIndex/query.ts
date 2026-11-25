import { useQuery } from "@tanstack/solid-query";

export const marketId = () =>
  useQuery(() => ({
    queryKey: ["market_index"],
    queryFn: () =>
      fetch("https://mainnet.zklighter.elliot.ai/api/v1/orderBooks").then(
        (raw) => raw.json()
      ),
    select: (data) => data.order_books,
  }));
