import Image from 'next/image';
import Link from 'next/link';

import type { Post } from '@/content/schema';
import { paths } from '@/lib/paths';

import { PostDate } from './post-date';

export function PostCard({ post, isPriority = false }: { post: Post; isPriority?: boolean }) {
  return (
    <article className="flex flex-col gap-2">
      {post.cover ? (
        <Image
          src={post.cover.url}
          alt={post.cover.alt}
          width={post.cover.width}
          height={post.cover.height}
          sizes="(min-width: 768px) 768px, 100vw"
          loading={isPriority ? 'eager' : 'lazy'}
          fetchPriority={isPriority ? 'high' : 'auto'}
        />
      ) : null}
      <h2 className="text-xl font-semibold">
        <Link href={paths.post(post.locale, post.slug)}>{post.title}</Link>
      </h2>
      <PostDate locale={post.locale} value={post.publishedAt} />
      <p>{post.excerpt}</p>
    </article>
  );
}
