import { createEffect, createMemo, createSignal, Loading } from "solid-js";

import { marketId } from "@/entities/marketIndex";
import { Modal, type ModalApi } from "@/shared/ui/Modal";

const Key = {
  Slash: { code: "Slash", value: "/" },
};

export default function Home() {
  const marketIdQuery = marketId();

  const btcMarketId = createMemo(
    () => marketIdQuery.data?.find(({ symbol }) => symbol === "BTC").market_id
  );

  const [modalApi, setModalApi] = createSignal<ModalApi>();
  let searchEl!: HTMLInputElement;
  const [searchString, setSearchString] = createSignal("");

  createEffect(
    () => modalApi(),
    (modalApi) => {
      if (!modalApi) return;

      const handleExtraSlash = (e: InputEvent) => {
        console.count("handler");
        const target = e.target as HTMLInputElement;

        if (e.data === Key.Slash.value) {
          const valueWithoutSlashs = target.value.replace(Key.Slash.value, "");
          target.value = valueWithoutSlashs;
        }
      };

      const handler = (e: KeyboardEvent) => {
        const target = e.target as HTMLElement;
        if (target.isContentEditable) return;
        if (target.matches("input, textarea, select")) return;

        if (e.code === Key.Slash.code) {
          modalApi.open();
          searchEl.addEventListener("input", handleExtraSlash, { once: true });
        }
      };

      document.addEventListener("keydown", handler);

      return () => document.removeEventListener("keydown", handler);
    }
  );

  return (
    <Loading>
      <main>
        <div>dlksajdlksaj</div>
        <h1>HELLOW</h1>
        <input
          onInput={(e) => setSearchString(e.target.value)}
          value={searchString()}
          class="rounded border-2 border-sky-500"
          type="text"
        />
      </main>

      <Modal setApi={setModalApi}>
        <search role="search">
          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <label>
              <input
                ref={searchEl}
                type="search"
                placeholder="Search..."
                value={searchString()}
                onChange={(e) => setSearchString(e.target.value)}
              />
            </label>
            <button type="submit">Search</button>
          </form>
        </search>
      </Modal>
    </Loading>
  );
}
