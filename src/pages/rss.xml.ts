import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { getPublishedPosts } from '../utils/posts';
import { withBase } from '../utils/url';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  const origin = context.site ?? new URL('https://example.com');
  const site = new URL(withBase('/'), origin);

  return rss({
    title: SITE.title,
    description: SITE.description,
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: new URL(withBase(`/posts/${post.id}/`), origin).href,
    })),
    customData: `<language>${SITE.lang}</language>`,
  });
}
