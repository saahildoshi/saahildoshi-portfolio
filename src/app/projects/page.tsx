import { ProjectGallery } from '@/components/ProjectGallery';
export const metadata = { title: 'Projects' };
export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 sm:py-16">
      <header className="mb-9 flex flex-wrap items-end justify-between gap-5">
        <h1 className="text-6xl font-medium tracking-[-0.04em] sm:text-8xl">Projects</h1>
        <p className="max-w-md text-lg leading-7 text-white/75">
          I saved the flight logs, photos of the first prototypes and the drawings we changed after testing.
        </p>
      </header>
      <ProjectGallery />
    </section>
  );
}
