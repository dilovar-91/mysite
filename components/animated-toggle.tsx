import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
 
export function AnimatedThemeToggle() {
  return (
    <div className="flex items-center gap-2 cursor-pointer">
      <AnimatedThemeToggler />
    </div>
  );
}