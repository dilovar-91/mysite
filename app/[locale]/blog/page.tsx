import { CalendarIcon, FileTextIcon } from "@radix-ui/react-icons";
import { BellIcon, Share2Icon } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { Marquee } from "@/components/magicui/marquee";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Sample blog content
const blogFiles = [
  {
    name: "Why TypeScript Wins in 2025",
    body: "TypeScript continues to dominate frontend development with improved tooling, type inference, and ecosystem support.",
  },
  {
    name: "Next.js 15: What’s New",
    body: "App Router enhancements, server actions, and React 19 integration make this the most powerful release yet.",
  },
  {
    name: "Building UIs with MagicUI",
    body: "How to leverage animated beams, bento grids, and marquee effects to create stunning user experiences.",
  },
  {
    name: "Deploying to Vercel Edge",
    body: "Learn how to optimize performance using Edge Functions and geodistributed rendering.",
  },
  {
    name: "AI-Powered Components",
    body: "The future of UI libraries: self-generating, adaptive, and animated with AI assistance.",
  },
];

const blogFeatures = [
  {
    Icon: FileTextIcon,
    name: "Latest Articles",
    description: "Explore our most recent blog posts and tutorials.",
    href: "/blog",
    cta: "View All",
    className: "col-span-3 lg:col-span-1",
    background: (
      <Marquee
        pauseOnHover
        className="absolute top-10 [--duration:40s] [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)]"
      >
        {blogFiles.map((file, idx) => (
          <figure
            key={idx}
            className={cn(
              "relative w-64 cursor-pointer overflow-hidden rounded-xl border p-5",
              "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
              "dark:border-gray-50/[.1] dark:bg-gray-50/[.05] dark:hover:bg-gray-50/[.1]",
              "transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none",
            )}
          >
            <div className="flex flex-col">
              <figcaption className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                {file.name}
              </figcaption>
              <blockquote className="mt-2 text-xs text-gray-600 dark:text-gray-300 line-clamp-2">
                {file.body}
              </blockquote>
            </div>
          </figure>
        ))}
      </Marquee>
    ),
  },
  {
    Icon: BellIcon,
    name: "Recent Updates",
    description: "Stay updated with the latest news and releases.",
    href: "/updates",
    cta: "Subscribe",
    className: "col-span-3 lg:col-span-2",
  },
  {
    Icon: Share2Icon,
    name: "Popular Integrations",
    description: "Discover how our tools integrate with your stack.",
    href: "/integrations",
    cta: "Explore",
    className: "col-span-3 lg:col-span-2",
  },
  {
    Icon: CalendarIcon,
    name: "Editorial Calendar",
    description: "See what we're publishing next.",
    href: "/calendar",
    cta: "View Schedule",
    className: "col-span-3 lg:col-span-1",
    background: (
      <Calendar
        mode="single"
        selected={new Date()}
        className="absolute right-2 top-12 origin-top scale-75 rounded-lg border shadow-lg transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)] group-hover:scale-90"
      />
    ),
  },
];

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Welcome to Our Blog
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Insights, tutorials, and updates on web development, design systems, and building with modern tools.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <BentoGrid className="max-w-6xl mx-auto">
        {blogFeatures.map((feature, idx) => (
          <BentoCard key={idx} {...feature} />
        ))}
      </BentoGrid>

      {/* Call to Action */}
      <div className="mt-20 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Want more content?
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Subscribe to our newsletter for weekly updates.
        </p>
        <div className="mt-6">
          <Button asChild size="lg" className="bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black">
            <Link href="/newsletter">Subscribe Now</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}