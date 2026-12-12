'use client';

import { useRef, useState } from 'react';
import NextImage from 'next/image';
import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { cn } from '@/lib/utils';

export type FigureCardProps = {
  src: string;
  caption: string;
  ratio?: string;
  portrait?: boolean;
  landscape?: boolean;
  wide?: boolean;
  ultraWide?: boolean;
  fit?: 'contain' | 'cover';
  position?: string;
  sizes?: string;
  className?: string;
};

export function FigureCard({
  src,
  caption,
  ratio,
  portrait,
  wide,
  ultraWide,
  fit = 'contain',
  position,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  className,
}: FigureCardProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const aspectRatio = ratio ?? (portrait ? '3/4' : ultraWide ? '8/1' : wide ? '5/2' : '16/9');

  return (
    <figure className={cn('min-w-0', className)}>
      <button
        type="button"
        style={{ aspectRatio }}
        aria-label={'Enlarge figure: ' + caption}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
        className="group relative block w-full cursor-zoom-in overflow-hidden bg-surface"
      >
        <NextImage
          src={src}
          alt={caption}
          fill
          className={cn(fit === 'cover' ? 'object-cover' : 'object-contain p-3', position)}
          sizes={sizes}
        />
        <span className="absolute bottom-2 right-2 grid size-9 place-items-center bg-primary/85 text-white transition group-hover:bg-primary group-hover:text-accentneongreen">
          <Maximize2 size={16} />
        </span>
      </button>
      <figcaption className="mt-3 max-w-prose text-sm leading-6 text-white/70">{caption}</figcaption>
      <dialog
        ref={dialog}
        className="figure-dialog"
        aria-label={caption}
        onClose={() => {
          setOpen(false);
          setZoom(false);
        }}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        {open && (
          <>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setZoom(!zoom)}
                className="inline-flex h-11 items-center gap-2 px-3 text-sm hover:text-accentneongreen"
              >
                {zoom ? (
                  <>
                    <ZoomOut size={18} />
                    Fit image
                  </>
                ) : (
                  <>
                    <ZoomIn size={18} />
                    Zoom in
                  </>
                )}
              </button>
              <button
                type="button"
                aria-label="Close figure"
                className="grid size-11 place-items-center hover:text-accentneongreen"
                onClick={() => dialog.current?.close()}
              >
                <X size={22} />
              </button>
            </div>
            <div className="min-h-0 overflow-auto" tabIndex={0} aria-label="Figure detail">
              <div className={zoom ? 'relative h-[150%] w-[200%] min-w-[75rem]' : 'relative size-full'}>
                <NextImage src={src} alt={caption} fill unoptimized className="object-contain" />
              </div>
            </div>
            <p className="mx-auto max-w-prose text-sm leading-6">{caption}</p>
          </>
        )}
      </dialog>
    </figure>
  );
}
