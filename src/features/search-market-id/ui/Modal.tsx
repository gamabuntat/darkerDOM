import {
  type ComponentProps,
  createEffect,
  createSignal,
  type FlowProps,
} from "solid-js";

import { Modal as _Modal, type ModalApi } from "@/shared/ui/Modal";
import { Key } from "@/shared/constants/Key";

type Props = FlowProps<{
  onOpen?: () => void;
}> &
  Omit<ComponentProps<typeof _Modal>, "setApi">;

export function Modal(_props: Props) {
  const [modalApi, setModalApi] = createSignal<ModalApi>();

  createEffect(
    () => modalApi(),
    (modalApi) => {
      if (!modalApi) return;

      const handler = (e: KeyboardEvent) => {
        const target = e.target as HTMLElement;
        if (target.isContentEditable) return;
        if (target.matches("input, textarea, select")) return;

        if (e.code === Key.Slash.code) {
          modalApi.el.addEventListener(
            "focusin",
            (e) => {
              console.count("whaaat");
              (e.target as HTMLInputElement).addEventListener(
                "input",
                (e) => {
                  const target = e.target as HTMLElement;
                  if (!target.matches("input")) return;
                  if (e.data === Key.Slash.value) {
                    console.debug(target.selectionStart, target.value);
                    target.value =
                      target.value.slice(0, target.selectionStart! - 1) +
                      target.value.slice(target.selectionStart!);
                  }
                },
                { once: true }
              );
            },
            { once: true }
          );
          modalApi.open();
        }
      };

      document.addEventListener("keydown", handler);

      return () => document.removeEventListener("keydown", handler);
    }
  );

  createEffect(
    () => modalApi(),
    (modalApi) => {
      const modalEl = modalApi?.el;
      if (!modalEl) return;

      const handler = () => _props.onOpen?.();
      modalEl.addEventListener("open", handler);

      return () => modalEl.removeEventListener("open", handler);
    }
  );

  return <_Modal setApi={setModalApi} {..._props} />;
}
