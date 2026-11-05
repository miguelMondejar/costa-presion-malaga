import {
  faDroplet,
  faWrench,
  faGaugeHigh,
} from "@fortawesome/free-solid-svg-icons";

export const SERVICES_DATA = [
  {
    icon: faGaugeHigh,
    title: "Bombeo",
    desc: "Soluciones para equipos e instalaciones de bombeo.",
    details: [
      "Instalación y revisión de sistemas de bombeo.",
      "Diagnóstico y atención de incidencias.",
      "Mantenimiento de equipos e instalaciones."
    ],
  },
  {
    icon: faDroplet,
    title: "Fontanería",
    desc: "Trabajos de fontanería para instalaciones y espacios residenciales.",
    details: [
      "Instalación y reparación de elementos de fontanería.",
      "Localización y resolución de averías.",
      "Atención de consultas y solicitudes de servicio."
    ],
  },
  {
    icon: faWrench,
    title: "Mantenimiento",
    desc: "Cuidado y puesta a punto de instalaciones y equipos.",
    details: [
      "Revisión y mantenimiento preventivo.",
      "Reparaciones y mantenimiento correctivo.",
      "Seguimiento de las necesidades de cada instalación."
    ],
  }
];
