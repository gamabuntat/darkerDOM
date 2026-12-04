import type { JSX } from "@solidjs/web";
import { createEffect, omit } from "solid-js";
import { X } from "@lucide/solid";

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

  const backdropClickHandler = (e: MouseEvent) => {
    const target = e.target;
    const backdropClick = target === api.el;

    if (backdropClick) {
      api.el.close();
    }
  };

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
      onClick={backdropClickHandler}
      {...omit(_props, "ref", "children", "class", "setApi")}
      class="h-dvh min-h-dvh w-full min-w-full justify-center bg-transparent backdrop:bg-transparent open:flex"
    >
      <div class={cn("flex h-full w-full max-w-prose flex-col", _props.class)}>
        <header class="flex w-full justify-end-safe px-0.5">
          <button
            onClick={() => api.close()}
            type="button"
            aria-label="close modal"
          >
            <X />
          </button>
        </header>
        <div class="flex flex-1 flex-col-reverse overflow-hidden">
          <div onClick={() => api.close()} class="flex-1" />
          <div class="max-h-full">{_props.children}</div>
        </div>
      </div>
    </dialog>
  );
}
