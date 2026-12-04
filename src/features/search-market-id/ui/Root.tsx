import {
  createSignal,
  For,
  Loading,
  createProjection,
  createMemo,
} from "solid-js";

import { getOrderBooks } from "@/entities/order-books";
import { paths } from "@/router";

import { Modal } from "./Modal";

export function Root() {
  const orderBooks = createMemo(() => getOrderBooks());

  const [searchString, setSearchStrign] = createSignal("");

  const visibleOrderBooks = createProjection(
    () => {
      const s = searchString();
      return orderBooks().filter((i) => i.symbol.includes(s));
    },
    [],
    { key: "market_id" }
  );

  return (
    <Loading>
      <Modal class="h-[calc(100%-max(env(safe-area-inset-bottom),1lh))]">
        <article class="h-full w-full px-0.5">
          <form
            class="relative flex h-full w-full flex-col"
            onSubmit={(e) => {
              e.preventDefault();
              console.log(searchString());
            }}
          >
            <label for="search-market-input" class="sr-only">
              Search market id
            </label>

            <input
              autofocus
              class="border bg-white font-mono"
              id="search-market-input"
              name="search-market-input"
              type="search"
              placeholder="explore the market"
              value={searchString()}
              onInput={(e) => setSearchStrign(e.target.value.toUpperCase())}
            />

            <ul class="min-h-1 w-full overflow-auto bg-white text-start font-mono empty:hidden">
              <For each={visibleOrderBooks}>
                {(item) => (
                  <li>
                    <a
                      href={paths.trade(item.symbol)}
                      class="flex hover:text-sky-700 hover:underline"
                    >
                      {item.symbol}
                    </a>
                  </li>
                )}
              </For>
            </ul>
          </form>
        </article>
      </Modal>
    </Loading>
  );
}
