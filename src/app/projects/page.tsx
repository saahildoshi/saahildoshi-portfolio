import { ProjectGallery } from '@/components/ProjectGallery';

export const metadata = { title: 'Engineering projects' };

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
      <p className="eyebrow">Selected projects · 2023–present</p>
      <h1 className="mb-10 mt-5 text-5xl font-medium tracking-[-0.06em] text-white sm:text-7xl">
        Engineering work
      </h1>
      <ProjectGallery />
    </section>
  );
}
