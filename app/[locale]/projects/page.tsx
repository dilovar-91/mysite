import ProjectCard from "@/components/project-card";
import {getTranslations} from 'next-intl/server';

export default async function page() {
  const t = await  getTranslations();
  return (
    <section className="container py-16">
      <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-12">
        {t('my_projects')}
      </h1>

      <ProjectCard />
    </section>
  );
}