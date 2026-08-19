import { ServiceDashboard } from "@/components/service-dashboard";
import { listServices } from "@/lib/services";

export default function Home() {
  return <ServiceDashboard initialServices={listServices()} />;
}
