'use client';

import React from 'react';

/** Opens the contact form popup (ContactFormModal, mounted in the root layout). */
export const openContactForm = (interestedIn?: string) =>
  window.dispatchEvent(new CustomEvent('open-contact-form', { detail: { interestedIn } }));

const BookDemoButton: React.FC<{ interestedIn: string }> = ({ interestedIn }) => (
  <button
    type="button"
    onClick={() => openContactForm(interestedIn)}
    className="rounded-full bg-[#1c7f8a] px-10 py-3 font-semibold text-white transition-colors hover:bg-[#156570]"
  >
    Book a demo
  </button>
);

export default BookDemoButton;
