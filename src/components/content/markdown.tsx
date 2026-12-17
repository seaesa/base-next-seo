import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown, { type Components } from 'react-markdown';

const isInternal = (href: string) => href.startsWith('/') && !href.startsWith('//');

/**
 * CMS markdown, no raw HTML (react-markdown drops it). The page title is the only `h1`, so body
 * headings start at `h2`; internal links prefetch through `Link`; images go through `next/image`.
 */
const COMPONENTS: Components = {
  h1: ({ children }) => <h2>{children}</h2>,
  a: ({ href = '', children }) =>
    isInternal(href) ? (
      <Link href={href}>{children}</Link>
    ) : (
      // oxlint-disable-next-line react/forbid-elements -- another site: next/link is for routes of this app
      <a href={href} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    ),
  img: ({ src, alt = '' }) =>
    typeof src === 'string' ? (
      // Markdown has no size, so the image fills its box at a 16:9 ratio.
      <span className="relative block aspect-video">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-cover"
        />
      </span>
    ) : null,
};

export function Markdown({ source }: { source: string }) {
  return (
    <div className="prose">
      <ReactMarkdown components={COMPONENTS}>{source}</ReactMarkdown>
    </div>
  );
}
