import React from 'react';
import Image from 'next/image';
import type { IconType } from 'react-icons';

export const SyntellioLogo = ({ className }: { className: string }) => (
  <Image src="/products/syntellio.png" alt="SYNTELLIO" width={800} height={123} className={`inline-block w-auto ${className}`} />
);

export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#16808c]">{children}</p>
);

export const IconBadge = ({ Icon, color }: { Icon: IconType; color: string }) => (
  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white" style={{ background: color }}>
    <Icon size={22} aria-hidden />
  </span>
);

export const Screen = ({ name, alt, width, height }: { name: string; alt: string; width: number; height: number }) => (
  <Image
    src={`/syntellio/${name}.png`}
    alt={alt}
    width={width}
    height={height}
    sizes="(max-width: 1024px) 100vw, 600px"
    className="h-auto w-full rounded-lg border border-slate-200 shadow-md"
  />
);

export const Disclosure = () => (
  <p className="mt-6 text-sm text-slate-500">
    Screens from the SYNTELLIO demo workspace: illustrative demo data, synthesised from anonymised retail data.
  </p>
);

export const color = { teal: '#1c7f8a', blue: '#2f7bf6', green: '#178058', purple: '#7e57c2', orange: '#e8683a', red: '#c0392b', navy: '#1f3a5f' };
export const heading = 'text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl';
export const card = 'rounded-xl border border-slate-200 bg-white p-6 shadow-md';
export const darkCard = 'rounded-xl bg-[#1a2127] p-6 text-white';
