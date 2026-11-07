import {
  faDroplet,
  faScrewdriverWrench,
  faToolbox,
  faWrench,
  faWater,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export const SERVICES = [
  {
    id: "bombeo",
    title: "Grupos de presión y bombeo",
    description:
      "Revisión y atención de grupos de presión, bombas y otros equipos de bombeo. Te ayudamos a identificar problemas de presión, ruidos o funcionamiento irregular y a valorar las opciones para recuperar un suministro de agua adecuado.",
    icon: faDroplet,
  },
  {
    id: "fontaneria",
    title: "Fontanería general",
    description:
      "Trabajos de fontanería para viviendas, comunidades y negocios: reparación de averías, sustitución de elementos y revisión de puntos de agua. Cuéntanos qué ocurre y dónde para valorar el trabajo que necesitas.",
    icon: faWrench,
  },
  {
    id: "mantenimiento",
    title: "Mantenimiento integral",
    description:
      "Revisiones y cuidado de equipos e instalaciones para ayudar a detectar incidencias y mantenerlos en buen estado. Podemos valorar las necesidades de mantenimiento de tu vivienda, comunidad o negocio y orientarte sobre las actuaciones convenientes.",
    icon: faScrewdriverWrench,
  },
  {
    id: "instalaciones-hidraulicas",
    title: "Instalaciones hidráulicas",
    description:
      "Instalación, adaptación y mejora de sistemas de distribución de agua en viviendas y locales. Revisamos las necesidades de la instalación y las características del espacio para plantear una solución adecuada a cada caso.",
    icon: faWater,
  },
  {
    id: "servicio-tecnico",
    title: "Servicio técnico",
    description:
      "Asistencia para revisar equipos e instalaciones de agua cuando aparece una avería o un funcionamiento anómalo. Analizamos los síntomas, te explicamos qué puede estar ocurriendo y valoramos los siguientes pasos antes de realizar el trabajo.",
    icon: faToolbox,
  },
] satisfies ReadonlyArray<{
  id: string;
  title: string;
  description: string;
  icon: IconDefinition;
}>;

export type ServiceTitle = (typeof SERVICES)[number]["title"] | "Otro";
