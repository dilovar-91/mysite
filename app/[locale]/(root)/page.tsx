

import { formatDate } from "@/lib/utils"
import TechStack from "./components/tech-stack"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import Link from "next/link"
import ProjectCard from "@/components/project-card"



export default function HomePage() {
  return (
    <div className="min-h-screen bg-background relative">
      <TechStack />


      {/* Latset Projects */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-10">
        <div className="flex justify-between mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Latset Projects
          </h2>

          <Link href={"/projects"} aria-label="See all projects">
            <Button variant={"outline"} className="ml-0.5">
              All Projects
              <ExternalLink className="size-4" />
            </Button>
          </Link>
        </div>

        <ProjectCard />
      </section>
      {/* Timeline */}
      <div className="max-w-5xl mx-auto px-6 lg:px-10 pt-10">
        <div className="relative">
          <div className="relative">
            {/* Entry 1 */}
            <div className="flex flex-col md:flex-row gap-y-6">
              <div className="md:w-48 flex-shrink-0">
                <div className="md:sticky md:top-8 pb-10">
                  <time className="text-sm font-medium text-muted-foreground block mb-3">
                    {formatDate(new Date("2025-04-01"))}
                  </time>
                  <div className="inline-flex relative z-10 items-center justify-center w-10 h-10 text-foreground border border-border rounded-lg text-sm font-bold">
                    1.9
                  </div>
                </div>
              </div>
              <div className="flex-1 md:pl-8 relative pb-10">
                <div className="hidden md:block absolute top-2 left-0 w-px h-full bg-border">
                  <div className="hidden md:block absolute -translate-x-1/2 size-3 bg-primary rounded-full z-10" />
                </div>
                <div className="space-y-6">
                  <div className="relative z-10 flex flex-col gap-2">
                    <h2 className="text-2xl font-semibold tracking-tight text-balance">
                      Release 1.9 – Stability & Performance
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {["Performance", "Bug Fixes"].map((tag) => (
                        <span
                          key={tag}
                          className="h-6 w-fit px-2 text-xs font-medium bg-muted text-muted-foreground rounded-full border flex items-center justify-center"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="prose dark:prose-invert max-w-none">
                    <div className="max-w-3xl mx-auto p-6 space-y-6">
                      <header className="space-y-2">
                        <h1 className="text-3xl font-bold text-gray-900">
                          Release 2.1 – Kimi K2 Support
                        </h1>
                        <p className="text-lg text-gray-600">
                          Major improvements to AI agent reasoning, conversation
                          handling, and multi-modal processing
                        </p>
                        <div className="text-sm text-gray-500">2025-06-30</div>
                        <div className="flex gap-2 flex-wrap mt-2">
                          {[
                            "AI",
                            "Performance",
                            "Reasoning",
                            "Multi-modal",
                          ].map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-blue-100 text-blue-800 px-3 py-1 text-xs font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </header>

                      <video
                        src="/demo.mp4"
                        controls
                        className="w-full rounded-lg shadow-md"
                      />

                      <ul className="list-disc list-inside space-y-2 text-gray-800">
                        <li>
                          <strong>Advanced reasoning engine</strong> with
                          improved logical thinking
                        </li>
                        <li>
                          <strong>Multi-modal processing</strong> for text,
                          images, and code analysis
                        </li>
                        <li>
                          <strong>Context-aware responses</strong> with better
                          conversation memory
                        </li>
                        <li>
                          <strong>Adaptive communication</strong> that matches
                          user preferences
                        </li>
                      </ul>

                      <div className="bg-gray-900 text-gray-100 rounded-lg overflow-hidden shadow-lg">
                        <div className="px-4 py-2 text-sm bg-gray-800 border-b border-gray-700">
                          Example of updated API usage
                        </div>
                        <pre className="p-4 overflow-x-auto text-sm">
                          <code>{`const agent = new AIAgent({
                                model: "kimi-k2",
                                reasoning: "enhanced",
                                multiModal: true,
                              })`}</code>
                        </pre>
                      </div>
                    </div>

                    <Accordion type="multiple" className="w-full not-prose">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Features</AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                          <ul className="list-disc space-y-2 pl-4">
                            <li>
                              <strong>60% faster response generation</strong>
                            </li>
                            <li>
                              Optimized model inference with reduced latency
                            </li>
                            <li>
                              Improved memory management for long conversations
                            </li>
                            <li>
                              Enhanced token efficiency and cost optimization
                            </li>
                            <li>Better handling of complex multi-step tasks</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-2">
                        <AccordionTrigger>Bug Fixes</AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                          <ul className="list-disc space-y-2 pl-4">
                            <li>
                              Fixed conversation context loss in long sessions
                            </li>
                            <li>Resolved inconsistent response formatting</li>
                            <li>Corrected memory retention issues</li>
                            <li>Fixed edge cases in code generation</li>
                            <li>Improved error handling and recovery</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </div>
              </div>
            </div>
            {/*--end of entry 1-- */}

            {/* Entry 2 */}
            <div className="flex flex-col md:flex-row gap-y-6">
              <div className="md:w-48 flex-shrink-0">
                <div className="md:sticky md:top-8 pb-10">
                  <time className="text-sm font-medium text-muted-foreground block mb-3">
                    {formatDate(new Date("2025-04-01"))}
                  </time>
                  <div className="inline-flex relative z-10 items-center justify-center w-10 h-10 text-foreground border border-border rounded-lg text-sm font-bold">
                    1.9
                  </div>
                </div>
              </div>
              <div className="flex-1 md:pl-8 relative pb-10">
                <div className="hidden md:block absolute top-2 left-0 w-px h-full bg-border">
                  <div className="hidden md:block absolute -translate-x-1/2 size-3 bg-primary rounded-full z-10" />
                </div>
                <div className="space-y-6">
                  <div className="relative z-10 flex flex-col gap-2">
                    <h2 className="text-2xl font-semibold tracking-tight text-balance">
                      Release 1.9 – Stability & Performance
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {["Performance", "Bug Fixes"].map((tag) => (
                        <span
                          key={tag}
                          className="h-6 w-fit px-2 text-xs font-medium bg-muted text-muted-foreground rounded-full border flex items-center justify-center"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="prose dark:prose-invert max-w-none">
                    <div className="max-w-3xl mx-auto p-6 space-y-6">
                      <header className="space-y-2">
                        <h1 className="text-3xl font-bold text-gray-900">
                          Release 2.1 – Kimi K2 Support
                        </h1>
                        <p className="text-lg text-gray-600">
                          Major improvements to AI agent reasoning, conversation
                          handling, and multi-modal processing
                        </p>
                        <div className="text-sm text-gray-500">2025-06-30</div>
                        <div className="flex gap-2 flex-wrap mt-2">
                          {[
                            "AI",
                            "Performance",
                            "Reasoning",
                            "Multi-modal",
                          ].map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-blue-100 text-blue-800 px-3 py-1 text-xs font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </header>

                      <video
                        src="/demo.mp4"
                        controls
                        className="w-full rounded-lg shadow-md"
                      />

                      <ul className="list-disc list-inside space-y-2 text-gray-800">
                        <li>
                          <strong>Advanced reasoning engine</strong> with
                          improved logical thinking
                        </li>
                        <li>
                          <strong>Multi-modal processing</strong> for text,
                          images, and code analysis
                        </li>
                        <li>
                          <strong>Context-aware responses</strong> with better
                          conversation memory
                        </li>
                        <li>
                          <strong>Adaptive communication</strong> that matches
                          user preferences
                        </li>
                      </ul>

                      <div className="bg-gray-900 text-gray-100 rounded-lg overflow-hidden shadow-lg">
                        <div className="px-4 py-2 text-sm bg-gray-800 border-b border-gray-700">
                          Example of updated API usage
                        </div>
                        <pre className="p-4 overflow-x-auto text-sm">
                          <code>{`const agent = new AIAgent({
                                model: "kimi-k2",
                                reasoning: "enhanced",
                                multiModal: true,
                              })`}</code>
                        </pre>
                      </div>
                    </div>

                    <Accordion type="multiple" className="w-full not-prose">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Features</AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                          <ul className="list-disc space-y-2 pl-4">
                            <li>
                              <strong>60% faster response generation</strong>
                            </li>
                            <li>
                              Optimized model inference with reduced latency
                            </li>
                            <li>
                              Improved memory management for long conversations
                            </li>
                            <li>
                              Enhanced token efficiency and cost optimization
                            </li>
                            <li>Better handling of complex multi-step tasks</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-2">
                        <AccordionTrigger>Bug Fixes</AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                          <ul className="list-disc space-y-2 pl-4">
                            <li>
                              Fixed conversation context loss in long sessions
                            </li>
                            <li>Resolved inconsistent response formatting</li>
                            <li>Corrected memory retention issues</li>
                            <li>Fixed edge cases in code generation</li>
                            <li>Improved error handling and recovery</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </div>
              </div>
            </div>
            {/*--end of entry 2-- */}

            {/* Entry 3 */}
            <div className="flex flex-col md:flex-row gap-y-6">
              <div className="md:w-48 flex-shrink-0">
                <div className="md:sticky md:top-8 pb-10">
                  <time className="text-sm font-medium text-muted-foreground block mb-3">
                    {formatDate(new Date("2025-04-01"))}
                  </time>
                  <div className="inline-flex relative z-10 items-center justify-center w-10 h-10 text-foreground border border-border rounded-lg text-sm font-bold">
                    1.9
                  </div>
                </div>
              </div>
              <div className="flex-1 md:pl-8 relative pb-10">
                <div className="hidden md:block absolute top-2 left-0 w-px h-full bg-border">
                  <div className="hidden md:block absolute -translate-x-1/2 size-3 bg-primary rounded-full z-10" />
                </div>
                <div className="space-y-6">
                  <div className="relative z-10 flex flex-col gap-2">
                    <h2 className="text-2xl font-semibold tracking-tight text-balance">
                      Release 1.9 – Stability & Performance
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {["Performance", "Bug Fixes"].map((tag) => (
                        <span
                          key={tag}
                          className="h-6 w-fit px-2 text-xs font-medium bg-muted text-muted-foreground rounded-full border flex items-center justify-center"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="prose dark:prose-invert max-w-none">
                    <div className="max-w-3xl mx-auto p-6 space-y-6">
                      <header className="space-y-2">
                        <h1 className="text-3xl font-bold text-gray-900">
                          Release 2.1 – Kimi K2 Support
                        </h1>
                        <p className="text-lg text-gray-600">
                          Major improvements to AI agent reasoning, conversation
                          handling, and multi-modal processing
                        </p>
                        <div className="text-sm text-gray-500">2025-06-30</div>
                        <div className="flex gap-2 flex-wrap mt-2">
                          {[
                            "AI",
                            "Performance",
                            "Reasoning",
                            "Multi-modal",
                          ].map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-blue-100 text-blue-800 px-3 py-1 text-xs font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </header>

                      <video
                        src="/demo.mp4"
                        controls
                        className="w-full rounded-lg shadow-md"
                      />

                      <ul className="list-disc list-inside space-y-2 text-gray-800">
                        <li>
                          <strong>Advanced reasoning engine</strong> with
                          improved logical thinking
                        </li>
                        <li>
                          <strong>Multi-modal processing</strong> for text,
                          images, and code analysis
                        </li>
                        <li>
                          <strong>Context-aware responses</strong> with better
                          conversation memory
                        </li>
                        <li>
                          <strong>Adaptive communication</strong> that matches
                          user preferences
                        </li>
                      </ul>

                      <div className="bg-gray-900 text-gray-100 rounded-lg overflow-hidden shadow-lg">
                        <div className="px-4 py-2 text-sm bg-gray-800 border-b border-gray-700">
                          Example of updated API usage
                        </div>
                        <pre className="p-4 overflow-x-auto text-sm">
                          <code>{`const agent = new AIAgent({
                                model: "kimi-k2",
                                reasoning: "enhanced",
                                multiModal: true,
                              })`}</code>
                        </pre>
                      </div>
                    </div>

                    <Accordion type="multiple" className="w-full not-prose">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Features</AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                          <ul className="list-disc space-y-2 pl-4">
                            <li>
                              <strong>60% faster response generation</strong>
                            </li>
                            <li>
                              Optimized model inference with reduced latency
                            </li>
                            <li>
                              Improved memory management for long conversations
                            </li>
                            <li>
                              Enhanced token efficiency and cost optimization
                            </li>
                            <li>Better handling of complex multi-step tasks</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-2">
                        <AccordionTrigger>Bug Fixes</AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                          <ul className="list-disc space-y-2 pl-4">
                            <li>
                              Fixed conversation context loss in long sessions
                            </li>
                            <li>Resolved inconsistent response formatting</li>
                            <li>Corrected memory retention issues</li>
                            <li>Fixed edge cases in code generation</li>
                            <li>Improved error handling and recovery</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </div>
              </div>
            </div>
            {/*--end of release notes-- */}


          </div>
        </div>
      </div>
    </div>
  )
}
