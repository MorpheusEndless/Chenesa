/**
 * Placeholder form definitions per service.
 * Replace each array with the real fields when provided.
 *
 * Field shape: { id, label, type, placeholder?, options?, required? }
 * Supported types: text, email, tel, number, date, time, select, textarea
 */
export const SERVICE_FORMS = {
    indoor: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "address", label: "Address", type: "text", placeholder: "House number, street, suburb", required: true },
      { id: "rooms", label: "Number of rooms", type: "select", options: ["1", "2", "3", "4", "5+"], required: true },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
    outdoor: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "address", label: "Address", type: "text", placeholder: "House number, street, suburb", required: true },
      { id: "area", label: "Size of area", type: "select", options: ["Small", "Medium", "Large"], required: true },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
    office: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "address", label: "Office address", type: "text", placeholder: "Building, street, suburb", required: true },
      { id: "size", label: "Office size", type: "select", options: ["Small", "Medium", "Large"], required: true },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
    moving: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "pickup", label: "Pickup address", type: "text", placeholder: "Where are you moving from?", required: true },
      { id: "dropoff", label: "Drop-off address", type: "text", placeholder: "Where are you moving to?", required: true },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
    babysitting: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "address", label: "Address", type: "text", placeholder: "House number, street, suburb", required: true },
      { id: "kids", label: "Number of kids", type: "select", options: ["1", "2", "3", "4+"], required: true },
      { id: "ages", label: "Kids' ages", type: "text", placeholder: "e.g. 3 and 7" },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
    laundry: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "address", label: "Address", type: "text", placeholder: "House number, street, suburb", required: true },
      { id: "loads", label: "Number of loads", type: "select", options: ["1", "2", "3", "4+"], required: true },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
    momHelper: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "address", label: "Address", type: "text", placeholder: "House number, street, suburb", required: true },
      { id: "hours", label: "Hours needed", type: "select", options: ["2", "4", "6", "8+"], required: true },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
    airbnb: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "address", label: "Property address", type: "text", placeholder: "House number, street, suburb", required: true },
      { id: "size", label: "Property size", type: "select", options: ["1 bed", "2 bed", "3 bed", "4+ bed"], required: true },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
    elderCare: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "address", label: "Address", type: "text", placeholder: "House number, street, suburb", required: true },
      { id: "hours", label: "Hours needed", type: "select", options: ["2", "4", "6", "8+"], required: true },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
    express: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "address", label: "Address", type: "text", placeholder: "House number, street, suburb", required: true },
      { id: "urgency", label: "How soon do you need it?", type: "select", options: ["Within 2 hours", "Within 4 hours", "Today"], required: true },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
    extraCare: [
      { id: "date", label: "Preferred date", type: "date", required: true },
      { id: "time", label: "Preferred time", type: "time", required: true },
      { id: "address", label: "Address", type: "text", placeholder: "House number, street, suburb", required: true },
      { id: "details", label: "What extra care do you need?", type: "text", placeholder: "Describe the extra care requested", required: true },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "Anything the ChenesaStar should know…" },
    ],
  };