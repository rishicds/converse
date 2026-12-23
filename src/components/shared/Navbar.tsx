"use client";
import React, { useState } from 'react';
import Link from "next/link";
import Image from "next/image";
import { FaChevronDown, FaChevronRight } from 'react-icons/fa';

const businessLinks = [
  { href: '/services/business-development', label: 'Business Development' },
  { href: '/services/brand-strategy', label: 'Brand Strategy' },
  { href: '/services/driving-growth', label: 'Driving Growth' },
  { href: '/services/financial-planning', label: 'Financial Planning' },
  { href: '/services/route-to-market', label: 'Route-to-market' },
  { href: '/services/supply-chain-logistics', label: 'Supply Chain & Logistics' },
];

const perceptionLogo = { src: '/products/perception.png', alt: 'PERCEPTION', width: 800, height: 103, className: 'h-5 w-auto' };
const questLogo = { src: '/products/quest.png', alt: 'Quest', width: 600, height: 308, className: 'h-10 w-auto' };
const syntellioLogo = { src: '/products/syntellio.png', alt: 'SYNTELLIO', width: 800, height: 123, className: 'h-6 w-auto' };

const researchGroups = [
  {
    label: 'Customer / Consumer',
    products: [
      { href: '/perception', logos: [perceptionLogo] },
      { href: '/perception-quest', logos: [perceptionLogo, questLogo] },
    ],
  },
  { label: 'Shopper / Retail', products: [{ href: '/syntellio', logos: [syntellioLogo] }] },
];

const ProductLogos = ({ logos }: { logos: (typeof perceptionLogo)[] }) => (
  <span className="flex h-10 items-center gap-2">
    {logos.map(({ alt, ...logo }, i) => (
      <React.Fragment key={alt}>
        {i > 0 && <span className="text-gray-700">+</span>}
        <Image alt={alt} {...logo} />
      </React.Fragment>
    ))}
  </span>
);

type Menu = 'business' | 'research';
const topLink = 'text-gray-700 hover:text-primary transition-colors font-open-sans text-lg';

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState<Menu | null>(null);
  const [activeGroup, setActiveGroup] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMobile = () => setIsMobileMenuOpen(false);

  // Opens on hover (mouse) or tap/click/Enter; closes on leave, blur, Escape or navigation.
  const menuProps = (menu: Menu) => ({
    className: 'relative',
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') setOpenMenu(menu); },
    onPointerLeave: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') setOpenMenu(null); },
    onBlur: (e: React.FocusEvent) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null); },
    onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Escape') setOpenMenu(null); },
  });
  const trigger = (menu: Menu, label: string) => (
    <button
      type="button"
      aria-expanded={openMenu === menu}
      onClick={() => setOpenMenu(menu)}
      className={`${topLink} flex items-center gap-2 whitespace-nowrap py-2`}
    >
      {label}
      <FaChevronDown size={12} aria-hidden />
    </button>
  );

  return (
    <nav className="bg-white border-b border-gray-100 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <Image src="/logo.png?v=2" alt="Converse Global Consulting Logo" width={200} height={67} priority />
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center space-x-8">
            <div {...menuProps('business')}>
              {trigger('business', 'Business/Marketing')}
              {openMenu === 'business' && (
                <div className="absolute left-0 top-full z-50 pt-2">
                  <ul className="w-64 overflow-hidden rounded-lg bg-[#002B5C] py-2 text-white shadow-xl">
                    {businessLinks.map(({ href, label }) => (
                      <li key={href}>
                        <Link href={href} onClick={() => setOpenMenu(null)} className="block px-5 py-3 hover:bg-[#0070c0] focus:bg-[#0070c0]">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div {...menuProps('research')}>
              {trigger('research', 'Research & Analytics')}
              {openMenu === 'research' && (
                <div className="absolute right-0 top-full z-50 pt-2">
                  <div className="flex overflow-hidden rounded-lg bg-white shadow-xl">
                    <div className="w-56 shrink-0 bg-[#002B5C] py-2 text-white">
                      {researchGroups.map((group, i) => (
                        <button
                          key={group.label}
                          type="button"
                          aria-expanded={activeGroup === i}
                          onMouseEnter={() => setActiveGroup(i)}
                          onClick={() => setActiveGroup(i)}
                          className={`flex w-full items-center justify-between px-5 py-4 text-left ${activeGroup === i ? 'bg-[#0070c0]' : ''}`}
                        >
                          {group.label}
                          <FaChevronRight size={12} aria-hidden />
                        </button>
                      ))}
                    </div>
                    <ul className="w-80 py-2">
                      {researchGroups[activeGroup].products.map(({ href, logos }) => (
                        <li key={href}>
                          <Link href={href} onClick={() => setOpenMenu(null)} className="block px-5 py-2 hover:bg-gray-100 focus:bg-gray-100">
                            <ProductLogos logos={logos} />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <Link href="/company" className={topLink}>Company</Link>
            <Link href="/#contact" className={`${topLink} whitespace-nowrap`}>Contact Us</Link>
          </div>

          <button
            type="button"
            className="lg:hidden text-gray-700 hover:text-primary"
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 border-t border-gray-200 pt-4 space-y-4">
            <details>
              <summary className={`${topLink} cursor-pointer`}>Business/Marketing</summary>
              <div className="ml-4 mt-2 space-y-3 text-gray-600">
                {businessLinks.map(({ href, label }) => (
                  <Link key={href} href={href} onClick={closeMobile} className="block hover:text-primary">{label}</Link>
                ))}
              </div>
            </details>
            <details>
              <summary className={`${topLink} cursor-pointer`}>Research &amp; Analytics</summary>
              <div className="ml-4 mt-2 space-y-3">
                {researchGroups.map(group => (
                  <div key={group.label}>
                    <div className="text-sm font-semibold text-blue-900">{group.label}</div>
                    {group.products.map(({ href, logos }) => (
                      <Link key={href} href={href} onClick={closeMobile} className="ml-2 mt-1 block">
                        <ProductLogos logos={logos} />
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </details>
            <Link href="/company" onClick={closeMobile} className={`${topLink} block`}>Company</Link>
            <Link href="/#contact" onClick={closeMobile} className={`${topLink} block`}>Contact Us</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
