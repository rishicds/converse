'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import { openContactForm } from '@/components/ui/BookDemoButton';

const ContactSection = () => {
  return (
  <section id="contact" className="pt-8 pb-16 relative overflow-hidden" >
        {/* Background pattern */}
       

  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="bg-[var(--background)]/80 rounded-lg p-8 backdrop-blur-sm ">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--primary)' }}>
              GET IN TOUCH WITH US
            </h2>
            <p className="text-[var(--foreground)] text-lg mb-8 max-w-2xl mx-auto opacity-80">
              Our team is ready to help you with your research & analytics as well as business related needs.
            </p>
            <Button
                onClick={() => {
                  // Track CTA click event
                  try {
                    fetch('/api/track-event', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ type: 'click', payload: { element: 'get-in-touch-cta' } }),
                    });
                  } catch (e) {
                    console.warn('Failed to send click tracking', e);
                  }
                  openContactForm();
                }}
              className="bg-[var(--button-primary)] text-white px-8 py-3 rounded-full border-2 border-[var(--button-primary)] hover:bg-[var(--button-primary-hover] hover:text-white transition-all duration-300 font-semibold"
            >
              GET IN TOUCH
            </Button>
          </div>
        </div>
        {/* Logo in bottom left */}
        {/* <img
          src="/logo.png?v=2"
          alt="Converse Global Consulting Logo"
          className="absolute left-8 bottom-8 w-62 h-auto z-20 hidden md:block"
          style={{ maxWidth: '290px' }}
        /> */}
      </section>
  );
};

export default ContactSection;
