/**
 * Island registry for visual editing. Replaces the starter's version, which
 * registered the demo `page` and `blog` islands. Header, footer and pages are
 * click-to-edit; posts (there are none yet) are edited through the /admin form.
 */
import type { IslandRegistry } from '@tinacms/astro/experimental';
import type { QueryResult } from '@tinacms/astro/data';

import type { ConfigQuery, PageQuery } from '../../tina/__generated__/types';
import type { CmsConfig } from './data';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import Entry from '../components/wordpress/Entry.astro';
import { getConfig, getPage } from './data';

/** Props for `Entry` from a page query, used by both the page route and the island. */
export const pageProps = (page: PageQuery['page']) => ({
	doc: { collection: 'page', title: page.title, values: page as Record<string, any> },
	byFile: new Map(),
});

export const islands: IslandRegistry = {
	page: {
		fetch: (_request, params) => getPage(params.get('path') ?? ''),
		component: Entry,
		wrapper: { tag: 'div' },
		propsFromData: (data) => pageProps((data as QueryResult<PageQuery>).data.page),
	},
	global: {
		fetch: () => getConfig(),
		component: Header,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({
			config: (data as QueryResult<ConfigQuery>).data?.config as CmsConfig | undefined,
		}),
	},
	'global-footer': {
		fetch: () => getConfig(),
		component: Footer,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({
			config: (data as QueryResult<ConfigQuery>).data?.config as CmsConfig | undefined,
		}),
	},
};
