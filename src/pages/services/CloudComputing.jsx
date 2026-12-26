import ServiceTemplate from "../../components/services/ServiceTemplate";
import { servicesData } from "../../data/servicesData";

export default function CloudComputing() {
  return <ServiceTemplate service={servicesData["cloud-computing"]} />;
}
