import type { JSX } from "@solidjs/web";
import { createEffect, omit } from "solid-js";

import { cn } from "../lib/cn";

export type ModalApi = {
  el: HTMLDialogElement;
  close: () => void;
  open: () => void;
};

type Props = JSX.DialogHtmlAttributes<HTMLDialogElement> & {
  setApi: (api: ModalApi) => unknown;
};

export function Modal(_props: Props) {
  let api!: ModalApi;

  createEffect(
    () => {},
    () => {
      const backdropClickHandler = (e: PointerEvent) => {
        const target = e.target;
        const backdropClick = target === api.el;

        if (backdropClick) {
          api.el.close();
        }
      };

      api.el.addEventListener("click", backdropClickHandler);

      return () => api.el.removeEventListener("click", backdropClickHandler);
    }
  );

  return (
    <dialog
      ref={[
        (el) => {
          api = {
            el,
            close: () => el.close(),
            open: () => el.showModal(),
          };

          _props.setApi?.(api);
          return el;
        },
        _props.ref,
      ]}
      {...omit(_props, "ref", "open", "onClose", "children", "class")}
      class="h-1 min-h-full min-w-full bg-transparent"
    >
      <div
        class={cn(
          "item-center relative top-1/2 mx-auto flex max-h-[calc(100dvh-var(--spacing)*10)] w-fit max-w-[calc(100%-var(--spacing)*10)] min-w-sm -translate-y-1/2 flex-col overflow-auto",
          _props.class
        )}
      >
        <header>Hellow</header>
        <article>{_props.children}</article>
      </div>
    </dialog>
  );
}
