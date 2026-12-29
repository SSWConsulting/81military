// Generated from migration/schema.json by generate-collections.ts — WordPress post type "page" (block editor)
import type { Collection } from 'tinacms';
import { businessCardTemplate } from '../../../src/components/mdx/BusinessCard.template';
import { youTubeEmbedTemplate } from '../../../src/components/mdx/YouTubeEmbed.template';
import wordpress from '../../../src/lib/wordpress.json';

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
    "type": "image",
    "name": "featured_image",
    "label": "Featured Image"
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

export const PageCollection: Collection = {
  name: 'page',
  label: "Pages",
  path: 'src/content/page',
  format: 'mdx',
  ui: {
    // Changed by hand: the front page is served at `/`, so preview it there. Re-add if this file is regenerated.
    router: ({ document }) => {
      const path = document._sys.breadcrumbs.join('/');
      return path === wordpress.frontPage.path ? '/' : `/${path}/`;
    },
  },
  fields,
};
