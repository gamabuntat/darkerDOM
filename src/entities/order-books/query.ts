import { query } from "@solidjs/router";
// import { useQuery } from "@tanstack/solid-query";

type Response = {
  order_books: {
    symbol: string;
    market_id: number;
    status: "active";
  }[];
};

export const getOrderBooks = query(
  () =>
    fetch("https://mainnet.zklighter.elliot.ai/api/v1/orderBooks")
      .then((raw): Promise<Response> => raw.json())
      .then((data) => data.order_books.filter((i) => i.status === "active")),

  "order_books"
);

// export const getOrderBooks = () =>
//   useQuery(() => ({
//     // reconcile: "market_id",
//     queryKey: ["market_index"],
//     queryFn: () =>
//       fetch("https://mainnet.zklighter.elliot.ai/api/v1/orderBooks").then(
//         (
//           raw
//         ): Promise<{
//           order_books: {
//             symbol: string;
//             market_id: number;
//             status: "active";
//           }[];
//         }> => raw.json()
//       ),
//     select: (data) => data.order_books.filter((i) => i.status === "active"),
//   }));
