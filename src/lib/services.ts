export type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  createdAt: string;
};

const seedServices: Service[] = [
  {
    id: "1",
    name: "Home Cleaning",
    category: "Cleaning",
    description: "Deep cleaning for apartments and houses.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Plumbing Repair",
    category: "Maintenance",
    description: "Fix leaks, clogs, and fixture installation.",
    createdAt: new Date().toISOString(),
  },
];

const services = new Map<string, Service>(
  seedServices.map((service) => [service.id, service]),
);

export function listServices(): Service[] {
  return Array.from(services.values()).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function createService(input: {
  name: string;
  category: string;
  description: string;
}): Service {
  const service: Service = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    category: input.category.trim(),
    description: input.description.trim(),
    createdAt: new Date().toISOString(),
  };

  services.set(service.id, service);
  return service;
}
