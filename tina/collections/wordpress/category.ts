// Generated from migration/schema.json by generate-collections.ts — WordPress taxonomy "category"
import type { Collection } from 'tinacms';

const fields: Collection['fields'] = [
  {
    "type": "string",
    "name": "title",
    "label": "Name",
    "isTitle": true,
    "required": true
  },
  {
    "type": "string",
    "name": "description",
    "label": "Description",
    "ui": {
      "component": "textarea"
    }
  },
  {
    "type": "reference",
    "name": "parent",
    "label": "Parent",
    "collections": [
      "category"
    ]
  }
];

export const CategoryCollection: Collection = {
  name: 'category',
  label: "Categories",
  path: 'src/content/category',
  format: 'json',
  ui: {
    router: ({ document }) => `/category/${document._sys.breadcrumbs.join('/')}/`,
  },
  fields,
};
