"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteConfig";

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState("Wholesale / Global Export");
  const [category, setCategory] = useState("Cashmere");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hi Kashmir Textile Industries! I'd like to request a B2B quotation:`,
      `• Name / Company: ${name.trim() || "Not specified"}`,
      email.trim() ? `• Business Email: ${email.trim()}` : "",
      `• Order Type: ${enquiryType}`,
      `• Collection: ${category}`,
      notes.trim() ? `• Requirements / Codes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-rule bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-serif text-xl font-bold text-ink">
        Request Export Quotation
      </h2>
      <p className="mt-1 text-xs text-steel">
        Submit your inquiry below—opens directly with our New Delhi export desk
        on WhatsApp.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold tracking-wider text-ink uppercase"
          >
            Name / Company *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Atelier Milano"
            className="mt-1.5 w-full rounded-sm border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink outline-none focus:border-navy focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-semibold tracking-wider text-ink uppercase"
          >
            Business Email
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="buyer@company.com"
            className="mt-1.5 w-full rounded-sm border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink outline-none focus:border-navy focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-type"
            className="block text-xs font-semibold tracking-wider text-ink uppercase"
          >
            Order Type
          </label>
          <select
            id="enquiry-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink outline-none focus:border-navy focus:bg-white"
          >
            <option>Wholesale / Global Export</option>
            <option>OEM / Private Label Manufacturing</option>
            <option>Boutique / Retail Order</option>
            <option>Sample Request</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-category"
            className="block text-xs font-semibold tracking-wider text-ink uppercase"
          >
            Collection
          </label>
          <select
            id="enquiry-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink outline-none focus:border-navy focus:bg-white"
          >
            <option>Cashmere</option>
            <option>Silk Cashmere</option>
            <option>Pashmina</option>
            <option>Kaftans</option>
            <option>Ponchos &amp; Capes</option>
            <option>Fur &amp; Laces</option>
            <option>Custom Shade Card / Mixed Order</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="enquiry-notes"
          className="block text-xs font-semibold tracking-wider text-ink uppercase"
        >
          Product Codes, Dimensions &amp; Quantity
        </label>
        <textarea
          id="enquiry-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Specify product codes (e.g., KTI-CS-01), target country, custom brand tag requirements, or thread shade numbers..."
          className="mt-1.5 w-full rounded-sm border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink outline-none focus:border-navy focus:bg-white"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-crimson px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-crimson-dark"
      >
        <MessageCircle className="h-4 w-4" />
        Send Quote Request via WhatsApp
      </button>
    </form>
  );
}
