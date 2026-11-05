export const QUOTE_SERVICES = ["Bombeo", "Fontanería", "Mantenimiento"];

export const QUOTE_REQUEST_FIELDS = [
  { name: "name", label: "Nombre", type: "text", required: true },
  { name: "phone", label: "Teléfono", type: "tel", required: false },
  { name: "email", label: "Email", type: "email", required: false },
  {
    name: "service",
    label: "Servicio",
    type: "select",
    options: QUOTE_SERVICES,
    required: true,
  },
  { name: "location", label: "Ubicación del trabajo", type: "text", required: true },
  { name: "details", label: "Descripción del trabajo", type: "textarea", required: true },
  { name: "website", type: "hidden", required: false },
];

export const QUOTE_REQUEST_INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
  service: "",
  location: "",
  details: "",
  website: "",
};
