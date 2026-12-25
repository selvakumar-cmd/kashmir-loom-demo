"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  Lock,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { CATEGORIES, type Product, type ProductCategory } from "@/data/catalog";
import { siteConfig } from "@/data/siteConfig";
import { useProductStore } from "@/lib/productStore";

const DEMO_EMAIL = "demo@kashmirtextileindustries.com";
const DEMO_PASS = "preview2026";
const SESSION_KEY = "kti_admin_preview_auth";

interface FormState {
  id?: string;
  name: string;
  code: string;
  category: ProductCategory;
  tagline: string;
  description: string;
  availability: Product["availability"];
  composition: string;
  dimensions: string;
  image: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  code: "KTI-NEW-01",
  category: "Cashmere",
  tagline: "",
  description: "",
  availability: "Export Ready",
  composition: "100% Fine Kashmiri Cashmere",
  dimensions: "200 cm × 70 cm",
  image: "/images/catalog/cashmere/item-01.jpg",
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminPage() {
  const { products, addProduct, updateProduct, deleteProduct, resetCatalog } =
    useProductStore();

  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<"All" | ProductCategory>("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        setAuthed(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === DEMO_EMAIL &&
      password.trim() === DEMO_PASS
    ) {
      setAuthed(true);
      setLoginError("");
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore
      }
    } else {
      setLoginError(
        `Invalid credentials. For preview mode use ${DEMO_EMAIL} / ${DEMO_PASS}`
      );
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    setPassword("");
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const openAdd = () => {
    setForm({
      ...EMPTY_FORM,
      code: `KTI-NEW-${String(products.length + 1).padStart(2, "0")}`,
    });
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    const comp =
      p.specs.find((s) =>
        ["Composition", "Material", "Fabric", "Base Fabric"].includes(s.label)
      )?.value || "";
    const dims =
      p.specs.find((s) =>
        ["Dimensions", "Sizing", "Length", "Standard Sizes"].includes(s.label)
      )?.value || "";

    setForm({
      id: p.id,
      name: p.name,
      code: p.code,
      category: p.category,
      tagline: p.tagline,
      description: p.description,
      availability: p.availability,
      composition: comp,
      dimensions: dims,
      image: p.image,
    });
    setModalOpen(true);
  };

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const id = form.id ?? `prod-${Date.now()}`;
    const slug = form.id
      ? products.find((p) => p.id === form.id)?.slug ?? slugify(form.name)
      : `${slugify(form.name)}-${Date.now().toString().slice(-4)}`;

    const payload: Product = {
      id,
      slug,
      code: form.code.trim() || "KTI-ITEM",
      name: form.name.trim(),
      category: form.category,
      tagline: form.tagline.trim(),
      description:
        form.description.trim() ||
        form.tagline.trim() ||
        "Export-grade Kashmiri textile crafted to specification.",
      image: form.image.trim() || "/images/catalog/cashmere/item-01.jpg",
      gallery: [form.image.trim() || "/images/catalog/cashmere/item-01.jpg"],
      availability: form.availability,
      specs: [
        {
          label: "Composition",
          value: form.composition.trim() || "Pure Kashmiri Blend",
        },
        {
          label: "Dimensions",
          value: form.dimensions.trim() || "Custom Sizing Available",
        },
        {
          label: "Private Label",
          value: "Custom Brand & Wash-Care Tags Available",
        },
        { label: "Origin", value: "Kashmir, India" },
      ],
    };

    if (form.id) {
      updateProduct(payload);
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  if (!authed) {
    return (
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-md border border-rule bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3 border-b border-rule pb-5">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-navy p-0.5">
              <Image
                src="/images/brand/logo.png"
                alt={siteConfig.brandName}
                fill
                className="object-cover object-left"
                sizes="40px"
              />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold text-ink">
                Admin Portal
              </h1>
              <p className="text-[11px] tracking-wider text-steel uppercase">
                {siteConfig.brandName}
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold tracking-wider text-ink uppercase"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={DEMO_EMAIL}
                className="mt-1.5 w-full rounded-sm border border-rule bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-navy focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold tracking-wider text-ink uppercase"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-1.5 w-full rounded-sm border border-rule bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-navy focus:bg-white"
              />
            </div>

            {loginError && (
              <p className="border border-crimson/30 bg-crimson/5 px-3 py-2 text-xs text-crimson">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-navy py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-navy-light"
            >
              <Lock className="h-3.5 w-3.5 text-brass" />
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-6 border border-rule bg-paper p-3.5 text-xs text-steel">
            <p className="font-semibold text-ink">Demo Preview Credentials</p>
            <p className="mt-1 font-mono text-[11px]">
              Email: {DEMO_EMAIL}
              <br />
              Pass: {DEMO_PASS}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-steel">
              Preview CMS runs locally in your browser. Private cloud database
              (Supabase / PostgreSQL) &amp; custom credentials are wired on
              final launch.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const filtered = products.filter((p) => {
    const matchesCat = filterCat === "All" || p.category === filterCat;
    const q = search.trim().toLowerCase();
    const matchesQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  const exportReadyCount = products.filter(
    (p) => p.availability === "Export Ready"
  ).length;
  const madeToOrderCount = products.filter(
    (p) => p.availability === "Made to Order"
  ).length;

  return (
    <section className="min-h-[75vh] bg-paper py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-crimson uppercase">
              Product Management CMS
            </p>
            <h1 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
              {siteConfig.brandName} — Catalogue Admin
            </h1>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 md:flex-nowrap">
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-sm bg-crimson px-3.5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-crimson-dark"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </button>
            <Link
              href="/products"
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-sm border border-navy bg-white px-3.5 py-2.5 text-xs font-semibold tracking-wider text-navy uppercase hover:bg-navy hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Catalogue
            </Link>
            <button
              type="button"
              onClick={() => {
                if (confirm("Reset catalogue back to the 24 default products?")) {
                  resetCatalog();
                }
              }}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-sm border border-rule bg-white px-3 py-2.5 text-xs font-medium text-steel hover:border-navy hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-sm border border-rule bg-white px-3 py-2.5 text-xs font-medium text-ink hover:bg-navy hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Total Styles", value: products.length },
            { label: "Collections", value: CATEGORIES.length - 1 },
            { label: "Export Ready", value: exportReadyCount },
            { label: "Made to Order", value: madeToOrderCount },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-rule bg-white p-5"
            >
              <p className="text-[11px] font-semibold tracking-wider text-steel uppercase">
                {stat.label}
              </p>
              <p className="mt-2 font-serif text-3xl font-bold text-ink">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Preview Sync Notice */}
        <div className="mt-6 border-l-4 border-brass bg-white px-4 py-3 text-xs text-steel">
          <strong className="text-ink">Preview CMS Active:</strong> Products you
          add, edit, or delete here immediately update the{" "}
          <Link href="/products" className="font-semibold text-crimson underline">
            /products
          </Link>{" "}
          catalogue inside this browser. On final launch, this connects to a
          live cloud database (Supabase / PostgreSQL) with private credentials.
        </div>

        {/* Search & Filter */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCat(cat)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-semibold tracking-wider uppercase ${
                  filterCat === cat
                    ? "border-navy bg-navy text-white"
                    : "border-rule bg-white text-steel hover:border-navy"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-sm border border-rule bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-navy"
            />
          </div>
        </div>

        {/* Product Table */}
        <div className="mt-6 overflow-x-auto border border-rule bg-white">
          <table className="min-w-full divide-y divide-rule text-left text-sm">
            <thead className="bg-navy text-[11px] font-semibold tracking-wider text-white uppercase">
              <tr>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-paper/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-10 shrink-0 overflow-hidden border border-rule bg-paper">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-ink">
                          {p.name}
                        </p>
                        <p className="truncate text-xs text-steel">
                          {p.tagline}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink">
                    {p.code}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-steel">
                    {p.category}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className="inline-block bg-paper px-2.5 py-1 text-[10px] font-semibold tracking-wider text-navy uppercase">
                      {p.availability}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      className="mr-2 inline-flex items-center gap-1 rounded-sm border border-rule px-2.5 py-1.5 text-xs font-medium text-navy hover:border-navy"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Delete "${p.name}"?`)) {
                          deleteProduct(p.id);
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-sm border border-crimson/30 px-2.5 py-1.5 text-xs font-medium text-crimson hover:bg-crimson hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-2xl overflow-auto border border-rule bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between border-b border-rule pb-3">
              <h2 className="font-serif text-xl font-bold text-ink">
                {form.id ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-sm border border-rule p-1.5 hover:bg-paper"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold tracking-wider text-ink uppercase">
                  Product Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full rounded-sm border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-navy focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider text-ink uppercase">
                  SKU Code *
                </label>
                <input
                  required
                  type="text"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  className="mt-1 w-full rounded-sm border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-navy focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider text-ink uppercase">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as ProductCategory,
                    })
                  }
                  className="mt-1 w-full rounded-sm border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-navy focus:bg-white"
                >
                  {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider text-ink uppercase">
                  Availability
                </label>
                <select
                  value={form.availability}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      availability: e.target.value as Product["availability"],
                    })
                  }
                  className="mt-1 w-full rounded-sm border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-navy focus:bg-white"
                >
                  <option value="Export Ready">Export Ready</option>
                  <option value="Made to Order">Made to Order</option>
                  <option value="Custom Colours Available">
                    Custom Colours Available
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider text-ink uppercase">
                  Dimensions
                </label>
                <input
                  type="text"
                  value={form.dimensions}
                  onChange={(e) =>
                    setForm({ ...form, dimensions: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-navy focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold tracking-wider text-ink uppercase">
                  Short Tagline *
                </label>
                <input
                  required
                  type="text"
                  value={form.tagline}
                  onChange={(e) =>
                    setForm({ ...form, tagline: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-navy focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold tracking-wider text-ink uppercase">
                  Composition / Fabric
                </label>
                <input
                  type="text"
                  value={form.composition}
                  onChange={(e) =>
                    setForm({ ...form, composition: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-navy focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold tracking-wider text-ink uppercase">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-navy focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold tracking-wider text-ink uppercase">
                  Product Photo (Upload or URL)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFile}
                  className="mt-1 block w-full text-xs text-steel"
                />
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="/images/catalog/cashmere/item-01.jpg"
                  className="mt-2 w-full rounded-sm border border-rule bg-paper px-3 py-2 text-xs outline-none focus:border-navy focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-rule pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-sm border border-rule px-5 py-2.5 text-xs font-semibold tracking-wider text-steel uppercase hover:border-navy"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-sm bg-navy px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-navy-light"
              >
                {form.id ? "Save Changes" : "Add to Catalogue"}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
