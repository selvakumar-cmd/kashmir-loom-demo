"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteConfig";

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [enquiryType, setEnquiryType] = useState("Retail / Personal");
  const [category, setCategory] = useState("Shawls");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hi! I'd like to submit a catalogue enquiry:`,
      `• Name: ${name.trim() || "Not specified"}`,
      `• Enquiry Type: ${enquiryType}`,
      `• Collection Interest: ${category}`,
      notes.trim() ? `• Details: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-stone bg-ivory p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold tracking-wider text-walnut uppercase"
          >
            Your Name / Business
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Aarav Mehta / Heritage Boutique"
            className="mt-1.5 w-full rounded-lg border border-stone bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-gold"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-type"
            className="block text-xs font-semibold tracking-wider text-walnut uppercase"
          >
            Enquiry Type
          </label>
          <select
            id="enquiry-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-stone bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-gold"
          >
            <option>Retail / Personal</option>
            <option>Wholesale / Boutique</option>
            <option>Custom Size / Commission</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="enquiry-category"
          className="block text-xs font-semibold tracking-wider text-walnut uppercase"
        >
          Collection of Interest
        </label>
        <select
          id="enquiry-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-stone bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-gold"
        >
          <option>Shawls</option>
          <option>Kaleens (Carpets &amp; Rugs)</option>
          <option>Clothes (Pherans &amp; Heritage Wear)</option>
          <option>Full Catalogue / Mixed Order</option>
        </select>
      </div>

      <div className="mt-4">
        <label
          htmlFor="enquiry-notes"
          className="block text-xs font-semibold tracking-wider text-walnut uppercase"
        >
          Requirements / Product Codes
        </label>
        <textarea
          id="enquiry-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Mention product codes, preferred dimensions, colours, or quantity..."
          className="mt-1.5 w-full rounded-lg border border-stone bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-gold"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 text-xs font-semibold tracking-[0.15em] text-ivory uppercase transition hover:bg-walnut"
      >
        <MessageCircle className="h-4 w-4 text-gold" />
        Send Enquiry on WhatsApp
      </button>
    </form>
  );
}
