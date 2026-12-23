'use client';

import React, { useState, useEffect } from 'react';

interface ContactFormData {
  name: string;
  company: string;
  phone: string;
  workEmail: string;
  interestedIn: string;
  details: string;
  website: string;
}

const ContactFormModal = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    company: '',
    phone: '',
    workEmail: '',
    interestedIn: '',
    details: '',
    website: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      // Track form submission event (for reporting)
      try {
        fetch('/api/track-event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'form_submission', payload: { interestedIn: formData.interestedIn, email: formData.workEmail } }),
        });
      } catch (e) {
        // non-fatal
        console.warn('Failed to send tracking event', e);
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitMessage({ type: 'success', text: 'Message sent successfully! We\'ll get back to you soon.' });
        // Reset form after successful submission
        setTimeout(() => {
          setFormData({
            name: '',
            company: '',
            phone: '',
            workEmail: '',
            interestedIn: '',
            details: '',
            website: ''
          });
          setIsPopupOpen(false);
          setSubmitMessage(null);
        }, 2000);
      } else {
        const error = await response.json();
        setSubmitMessage({ type: 'error', text: error.error || 'Failed to send message. Please try again.' });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitMessage({ type: 'error', text: 'An error occurred. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<{ interestedIn?: string }>;
      setIsPopupOpen(true);
      setFormData(prev => ({
        ...prev,
        interestedIn: customEvent.detail?.interestedIn ?? prev.interestedIn
      }));
    };

    window.addEventListener('open-contact-form', handler);

    return () => {
      window.removeEventListener('open-contact-form', handler);
    };
  }, []);

  return (
    <>
      {/* Popup Modal */}
      {isPopupOpen && (
        <div role="dialog" aria-modal="true" aria-label="Get in touch" className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[var(--background)] rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold" style={{ color: 'var(--primary)' }}>Get in Touch</h3>
                <button
                  onClick={() => setIsPopupOpen(false)}
                  aria-label="Close"
                  className="text-[var(--foreground)] hover:text-[var(--primary)] text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Left side text */}
              <div className="mb-6 p-4 bg-[var(--background)] rounded-lg border-l-4 border-[var(--primary)]">
                <p className="text-[var(--foreground)]">
                  Share these details to set up a meeting with us
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--foreground)' }}>
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-[var(--primary)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent bg-[var(--background)] text-[var(--foreground)]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--foreground)' }}>
                      Work email *
                    </label>
                    <input
                      type="email"
                      name="workEmail"
                      value={formData.workEmail}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-[var(--primary)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent bg-[var(--background)] text-[var(--foreground)]"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--foreground)' }}>
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-[var(--primary)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent bg-[var(--background)] text-[var(--foreground)]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--foreground)' }}>
                      Website
                    </label>
                    <input
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-[var(--primary)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent bg-[var(--background)] text-[var(--foreground)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--foreground)' }}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-[var(--primary)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent bg-[var(--background)] text-[var(--foreground)]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--foreground)' }}>
                    Interested in
                  </label>
                  <select
                    name="interestedIn"
                    value={formData.interestedIn}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-[var(--primary)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent bg-[var(--background)] text-[var(--foreground)]"
                  >
                    <option value="">Select an option</option>
                    <option value="research-analytics">Research & Analytics</option>
                    <option value="business-consulting">Business Consulting</option>
                    <option value="both">Both Services</option>
                    <option value="perception-demo">Perception Demo</option>
                    <option value="perception-quest-demo">Perception + Quest Demo</option>
                    <option value="syntellio-demo">Syntellio Demo</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--foreground)' }}>
                    Or share some details about your business and what you have in mind.
                  </label>
                  <textarea
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-[var(--primary)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent resize-vertical bg-[var(--background)] text-[var(--foreground)]"
                  />
                </div>

                <div className="text-sm mb-4" style={{ color: 'var(--foreground)', opacity: 0.7 }}>
                  I agree with Terms and Conditions, Privacy Policy and Cookie Policy
                </div>

                {submitMessage && (
                  <div className={`p-3 rounded-md mb-4 ${submitMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {submitMessage.text}
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[var(--primary)] text-[var(--background)] px-6 py-2 rounded-md hover:bg-[var(--foreground)] hover:text-[var(--primary)] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send message'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ContactFormModal;

