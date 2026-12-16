import type { Template } from "tinacms";

/** Rich-text block for a business in Gateway Court: name, logo, contact details and an optional description. */
export const businessCardTemplate: Template = {
  name: "BusinessCard",
  label: "Business Card",
  ui: {
    defaultItem: {
      name: "Business name",
      address: "81 Military Rd, Neutral Bay NSW 2089",
    },
  },
  fields: [
    { name: "name", label: "Business name", type: "string", required: true },
    {
      name: "logo",
      label: "Logo",
      type: "image",
      description: "Optional. Shown next to the business name.",
    },
    { name: "address", label: "Address", type: "string" },
    {
      name: "mapUrl",
      label: "Map link",
      type: "string",
      description: "A Google Maps link to the business. Shown as \"View on map\" after the address.",
    },
    {
      name: "phone",
      label: "Phone",
      type: "string",
      description: "Shown as a tap-to-call link, e.g. +61 2 9953 3000.",
    },
    { name: "website", label: "Website", type: "string", description: "Full URL, e.g. https://www.ssw.com.au/" },
    {
      name: "children",
      label: "Description",
      type: "rich-text",
      description: "Optional text shown inside the card, under the contact details.",
    },
  ],
};
