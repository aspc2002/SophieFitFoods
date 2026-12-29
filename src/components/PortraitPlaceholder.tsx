import { Plate } from "./Plate";

/**
 * Stands in for Sophie's photograph. When you have one, add it as photos/sophie.jpg,
 * run "npm run images", and replace <PortraitPlaceholder /> with
 * <Photo name="sophie" alt="Sophie in her kitchen" sizes="(min-width: 1024px) 560px, 100vw" className="..." />
 */
export function PortraitPlaceholder({ id, className = "" }: { id: string; className?: string }) {
  return (
    <div role="img" aria-label="Space for a photograph of Sophie, coming soon" className={`relative overflow-hidden rounded-lg bg-fats ${className}`}>
      <Plate id={id} decorative className="absolute -bottom-[22%] -right-[28%] w-[105%] max-w-none" />
      <p className="absolute left-6 top-6 max-w-[9ch] font-serif text-3xl italic leading-tight sm:left-8 sm:top-8 sm:text-4xl">Sophie’s photo is on its way</p>
    </div>
  );
}
