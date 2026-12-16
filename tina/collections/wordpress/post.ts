// Generated from migration/schema.json by generate-collections.ts — WordPress post type "post" (block editor)
import type { Collection } from 'tinacms';
import { businessCardTemplate } from '../../../src/components/mdx/BusinessCard.template';
import { youTubeEmbedTemplate } from '../../../src/components/mdx/YouTubeEmbed.template';

const fields: Collection['fields'] = [
  {
    "type": "string",
    "name": "title",
    "label": "Title",
    "isTitle": true,
    "required": true
  },
  {
    "type": "datetime",
    "name": "date",
    "label": "Publish date"
  },
  {
    "type": "string",
    "name": "excerpt",
    "label": "Excerpt",
    "ui": {
      "component": "textarea"
    }
  },
  {
    "type": "image",
    "name": "featured_image",
    "label": "Featured Image"
  },
  {
    "type": "object",
    "name": "categories",
    "label": "Categories",
    "list": true,
    "fields": [
      {
        "type": "reference",
        "name": "item",
        "label": "Category",
        "collections": [
          "category"
        ]
      }
    ],
    "ui": {
      "itemProps": (item) => ({ label: item?.item?.split('/').pop()?.replace(/\.(mdx|json)$/, '') })
    }
  },
  {
    "type": "object",
    "name": "tags",
    "label": "Tags",
    "list": true,
    "fields": [
      {
        "type": "reference",
        "name": "item",
        "label": "Tag",
        "collections": [
          "tag"
        ]
      }
    ],
    "ui": {
      "itemProps": (item) => ({ label: item?.item?.split('/').pop()?.replace(/\.(mdx|json)$/, '') })
    }
  },
  {
    "type": "rich-text",
    "name": "body",
    "label": "Content",
    "isBody": true,
    // Added by hand (not from WordPress): rich-text blocks editors can insert. Re-add if this file is regenerated.
    "templates": [businessCardTemplate, youTubeEmbedTemplate]
  }
];

export const PostCollection: Collection = {
  name: 'post',
  label: "Posts",
  path: 'src/content/post',
  format: 'mdx',
  ui: {
    router: ({ document }) => `/${document._sys.breadcrumbs.join('/')}/`,
  },
  fields,
};
