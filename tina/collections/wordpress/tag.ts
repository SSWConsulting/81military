// Generated from migration/schema.json by generate-collections.ts — WordPress taxonomy "post_tag"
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
  }
];

export const TagCollection: Collection = {
  name: 'tag',
  label: "Tags",
  path: 'src/content/tag',
  format: 'json',
  ui: {
    router: ({ document }) => `/tag/${document._sys.breadcrumbs.join('/')}/`,
  },
  fields,
};
