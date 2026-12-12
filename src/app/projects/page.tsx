import { ProjectGallery } from '@/components/ProjectGallery';

export const metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 sm:py-16">
      <h1 className="mb-8 text-6xl font-medium tracking-[-0.04em] sm:text-8xl">Projects</h1>
      <ProjectGallery />
    </section>
  );
}
