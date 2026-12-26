import ServiceTemplate from "../../components/services/ServiceTemplate";
import { servicesData } from "../../data/servicesData";

export default function SoftwareDevelopment() {
  return <ServiceTemplate service={servicesData["software-development"]} />;
}
