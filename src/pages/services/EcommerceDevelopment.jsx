import ServiceTemplate from "../../components/services/ServiceTemplate";
import { servicesData } from "../../data/servicesData";

export default function EcommerceDevelopment() {
  return <ServiceTemplate service={servicesData["ecommerce-development"]} />;
}
