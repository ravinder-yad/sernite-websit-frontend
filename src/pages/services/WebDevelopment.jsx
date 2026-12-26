import ServiceTemplate from "../../components/services/ServiceTemplate";
import { servicesData } from "../../data/servicesData";

export default function WebDevelopment() {
  return <ServiceTemplate service={servicesData["web-development"]} />;
}
