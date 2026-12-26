import ServiceTemplate from "../../components/services/ServiceTemplate";
import { servicesData } from "../../data/servicesData";

export default function IosAppDevelopment() {
  return <ServiceTemplate service={servicesData["ios-app-development"]} />;
}
