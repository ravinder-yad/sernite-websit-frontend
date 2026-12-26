import ServiceTemplate from "../../components/services/ServiceTemplate";
import { servicesData } from "../../data/servicesData";

export default function AiMachineLearning() {
  return <ServiceTemplate service={servicesData["ai-machine-learning"]} />;
}
