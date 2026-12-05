"use client";

import { useRef, useState } from "react";

type InstagramReelButtonProps = {
  postId: string;
  title: string;
};

export function InstagramReelButton({
  postId,
  title,
}: InstagramReelButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openDialog() {
    dialogRef.current?.showModal();
    setIsOpen(true);
  }

  return (
    <>
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-full bg-ribbon px-5 py-3 font-semibold text-navy hover:bg-ribbon/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ribbon"
        onClick={openDialog}
      >
        <span aria-hidden="true">▶</span>
        Watch video
      </button>
      <dialog
        ref={dialogRef}
        aria-label={`${title} video`}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-navy p-4 text-white backdrop:bg-navy/90"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
      >
        <button
          type="button"
          autoFocus
          className="absolute right-4 top-4 z-10 rounded-full border border-white/60 bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => dialogRef.current?.close()}
        >
          Close video
        </button>
        <div className="flex h-full flex-col items-center justify-center gap-3 pt-10">
          <p className="text-center font-semibold">{title}</p>
          {isOpen ? (
            <iframe
              className="h-[68dvh] aspect-[9/16] max-w-full border-0 bg-black"
              src={`https://www.instagram.com/p/${postId}/embed/`}
              title={`${title} video from Super Joey Foundation HQ on Instagram`}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : null}
          <a
            className="text-sm text-white underline underline-offset-4"
            href={`https://www.instagram.com/p/${postId}/embed/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open video separately
          </a>
        </div>
      </dialog>
    </>
  );
}
