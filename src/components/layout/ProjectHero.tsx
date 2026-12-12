import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

type Props = {
  image: string;
  badge: string;
  title: string;
  subtitle: string;
  alt: string;
  contain?: boolean;
};

export default function ProjectHero({ image, badge, title, subtitle, alt, contain }: Props) {
  return (
    <header className="project-cover mx-auto grid max-w-6xl items-center gap-8 px-6 py-10 lg:grid-cols-2 lg:gap-12 lg:py-16">
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-accentneongreen"
        >
          <ArrowLeft size={16} /> All projects
        </Link>
        <h1 className="mb-4 mt-7 text-balance font-medium leading-[1.02] tracking-[-0.04em] text-paper">
          {title}
        </h1>
        <p className="text-sm leading-6 text-accentneongreen">{badge}</p>
        <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">{subtitle}</p>
      </div>
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 520px, 100vw"
          className={contain ? 'object-contain' : 'object-cover'}
        />
      </div>
    </header>
  );
}
