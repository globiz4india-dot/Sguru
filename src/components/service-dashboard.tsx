"use client";

import { FormEvent, useState } from "react";

import type { Service } from "@/lib/services";

const initialForm = {
  name: "",
  category: "",
  description: "",
};

type ServiceDashboardProps = {
  initialServices: Service[];
};

export function ServiceDashboard({ initialServices }: ServiceDashboardProps) {
  const [services, setServices] = useState(initialServices);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<string | null>(null);

  async function refreshServices() {
    const response = await fetch("/api/services");
    const data = (await response.json()) as { services: Service[] };
    setServices(data.services);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const response = await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setStatus(data.error ?? "Unable to create service.");
      return;
    }

    setForm(initialForm);
    setStatus("Service added successfully.");
    await refreshServices();
  }

  return (
    <div className="min-h-full bg-slate-950 text-slate-100">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12">
        <header className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
            Service Guru
          </p>
          <h1 className="text-4xl font-semibold tracking-tight">
            Manage local service offerings
          </h1>
          <p className="max-w-2xl text-slate-300">
            Browse seeded services and add new ones through the API-backed
            dashboard.
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Available services</h2>
              <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
                {services.length} total
              </span>
            </div>

            <ul className="space-y-4">
              {services.map((service) => (
                <li
                  key={service.id}
                  className="rounded-2xl border border-white/10 bg-slate-900/70 p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-medium">{service.name}</h3>
                      <p className="mt-1 text-sm text-cyan-200">
                        {service.category}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {service.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-slate-900/80 p-6"
          >
            <h2 className="text-xl font-semibold">Add a service</h2>
            <p className="mt-2 text-sm text-slate-400">
              Creates a record through `POST /api/services`.
            </p>

            <label className="mt-6 block space-y-2 text-sm">
              <span>Name</span>
              <input
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 outline-none ring-cyan-400 focus:ring-2"
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                placeholder="Garden maintenance"
                required
              />
            </label>

            <label className="mt-4 block space-y-2 text-sm">
              <span>Category</span>
              <input
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 outline-none ring-cyan-400 focus:ring-2"
                value={form.category}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    category: event.target.value,
                  }))
                }
                placeholder="Landscaping"
                required
              />
            </label>

            <label className="mt-4 block space-y-2 text-sm">
              <span>Description</span>
              <textarea
                className="min-h-28 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 outline-none ring-cyan-400 focus:ring-2"
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                placeholder="Weekly lawn care and seasonal planting."
                required
              />
            </label>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-cyan-400 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
            >
              Save service
            </button>

            {status ? (
              <p className="mt-4 text-sm text-cyan-200" role="status">
                {status}
              </p>
            ) : null}
          </form>
        </section>
      </main>
    </div>
  );
}
