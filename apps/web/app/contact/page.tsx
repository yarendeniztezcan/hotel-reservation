"use client";

import { useState } from "react";
import FAQAccordion from "@/components/contact/FAQAccordion";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <main className="fade-in">
      <section className="bg-navy-900 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h1 className="font-serif text-4xl font-bold mb-4">Get in Touch</h1>
          <p className="text-gray-300">We would love to hear from you</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-6">Send us a Message</h3>
                <ContactForm />
              </div>
              <FAQAccordion />
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-6">Contact Information</h3>
                <div className="space-y-5">
                  <ContactItem icon="fa-map-marker-alt" title="Address" text="123 Luxury Avenue, Manhattan, NY 10001" />
                  <ContactItem icon="fa-phone" title="Phone" text="+1 (212) 555-0199" subtext="24/7 Concierge" />
                  <ContactItem icon="fa-envelope" title="Email" text="reservations@grandhotel.com" />
                  <ContactItem icon="fab fa-whatsapp" title="WhatsApp" text="+1 (212) 555-0199" subtext="Quick responses during business hours" />
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.217676750664!2d-73.98784408459418!3d40.75797467932688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactItem({ icon, title, text, subtext }: { icon: string; title: string; text: string; subtext?: string }) {
  return (
    <div className="flex items-start space-x-4">
      <div className="w-12 h-12 bg-gold-50 rounded-lg flex items-center justify-center flex-shrink-0">
        <i className={`fas ${icon} text-gold-600`} />
      </div>
      <div>
        <p className="font-medium text-navy-900">{title}</p>
        <p className="text-gray-500 text-sm">{text}</p>
        {subtext && <p className="text-gray-400 text-xs">{subtext}</p>}
      </div>
    </div>
  );
}