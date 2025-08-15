'use client'
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Terminal,
  TypingAnimation,
  AnimatedSpan,
} from "@/components/magicui/terminal";
import { usePathname } from "next/navigation";

// Import the custom styles
import "./404.css";

export default function NotFound() {
   const pathname = usePathname(); // Get the current (not found) route
  return ( 
        <div className="terminal-background">
      <div className="container mx-auto px-4 flex items-center justify-center min-h-screen">
        <div className="max-w-lg w-[750px]">
          <Terminal className="bg-black border border-green-700 rounded-lg shadow-2xl p-4">
            <TypingAnimation className="text-red-500 font-bold">
              ❌ 404 — Page Not Found
            </TypingAnimation>

            <AnimatedSpan className="text-yellow-400 mt-2">
              <span>⚠️  The requested route does not exist.</span>
            </AnimatedSpan>

            <TypingAnimation className="text-gray-300 mt-3">
              > Searching for nearby routes...
            </TypingAnimation>

            <AnimatedSpan className="text-green-500">
              <span>✔ Checking /home...</span>
            </AnimatedSpan>
            <AnimatedSpan className="text-green-500">
              <span>✔ Checking /docs...</span>
            </AnimatedSpan>

            <AnimatedSpan className="text-red-500 mt-2">
               Tip: The page  {pathname} does not exist. 
            </AnimatedSpan>
            <AnimatedSpan className="text-red-500">
              <span>✖ No valid route found.</span>
            </AnimatedSpan>

            <TypingAnimation className="text-blue-400 mt-2">
              Tip: Maybe you were looking for the homepage?
            </TypingAnimation>

            <div className="mt-4 flex justify-end">
              <Link href="/">
                <Button className="bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-2 rounded">
                  ← Go Home
                </Button>
              </Link>
            </div>

            <TypingAnimation className="text-muted-foreground text-xs mt-4">
              [System] No harm done. Just a little detour in the code.
            </TypingAnimation>
          </Terminal>
        </div>
      </div>
    </div>
  );
}