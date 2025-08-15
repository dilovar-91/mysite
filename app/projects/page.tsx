import ProjectCard from "@/components/project-card";

export default function page() {
  return (
    <section className="container py-16">
      <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-12">
        My projects
      </h1>

      <ProjectCard />
    </section>
  );
}