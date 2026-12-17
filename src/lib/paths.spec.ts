import { describe, expect, it } from 'vitest';

import { paths } from './paths';

describe('paths', () => {
  it('leaves the default locale unprefixed and prefixes the others', () => {
    expect(paths.home('vi')).toBe('/');
    expect(paths.home('en')).toBe('/en');
    expect(paths.post('vi', 'xin-chao')).toBe('/blog/xin-chao');
    expect(paths.post('en', 'hello')).toBe('/en/blog/hello');
  });

  it('gives page one of a list the bare list path, so it has a single URL', () => {
    expect(paths.blog('vi')).toBe('/blog');
    expect(paths.blog('vi', 1)).toBe('/blog');
    expect(paths.blog('en', 3)).toBe('/en/blog/page/3');
  });
});

describe('paths of other entries', () => {
  it('builds category, author, page, feed and OG image paths', () => {
    expect(paths.category('en', 'guides')).toBe('/en/category/guides');
    expect(paths.author('vi', 'an')).toBe('/author/an');
    expect(paths.page('en', 'about')).toBe('/en/about');
    expect(paths.feed('vi')).toBe('/feed.xml');
    expect(paths.ogImage('vi', 'x')).toBe('/og/vi/x');
  });
});
