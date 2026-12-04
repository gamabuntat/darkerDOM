import { useParams } from "@solidjs/router";

import { paths } from "@/router";
import * as SearchMarketId from "@/features/search-market-id";
import { createEffect } from "solid-js";

export default function CurrentTrade() {
  const params = useParams(paths.trade);

  createEffect(
    () => params.symbol,
    (_symbol) => {
      const ws = new WebSocket("wss://mainnet.zklighter.elliot.ai/stream");

      const onOpen = () => {
        ws.send(
          JSON.stringify({
            type: "subscribe",
            channel: `order_book/${1}`,
          })
        );
      };

      const onMessage = (e: MessageEvent) => {
        console.debug(e);
      };

      ws.addEventListener("open", onOpen);
      ws.addEventListener("message", onMessage);

      return () => {
        ws.removeEventListener("open", onOpen);
        ws.removeEventListener("message", onMessage);
      };
    }
  );

  return (
    <>
      {params.symbol}
      <SearchMarketId.ui.Root />
    </>
  );
}
