import { site } from "@/content/site";

const icons: Record<string, string> = {
  TikTok: "M16 3c.3 2.4 1.7 3.9 4 4.1v3.1c-1.5.1-2.8-.4-4-1.2v5.9c0 7-8.2 8.1-11 3.7-2.3-3.7-.1-8.5 4.9-8.5v3.3c-2.4-.2-3.7 1.4-3.2 3.2.6 2.1 5.8 2.2 5.8-1.9V3H16z",
  Instagram: "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zm0 2A2.5 2.5 0 0 0 5 7.5v9A2.5 2.5 0 0 0 7.5 19h9a2.5 2.5 0 0 0 2.5-2.5v-9A2.5 2.5 0 0 0 16.5 5h-9zM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z",
  Facebook: "M13.5 21v-7.5H16l.5-3h-3V8.7c0-1 .4-1.7 1.8-1.7h1.4V4.2C16.3 4.1 15.5 4 14.6 4c-2.5 0-4.1 1.5-4.1 4.2v2.3H8v3h2.5V21h3z",
  YouTube: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z",
};

/** Profiles without a link yet are shown as "coming soon", never as a dead link. */
export function SocialLinks() {
  const anyMissing = site.social.some((s) => !s.url);
  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        {site.social.map(({ name, url }) => {
          const icon = <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d={icons[name]} /></svg>;
          const shape = "grid size-11 place-items-center rounded-md border border-current/30";
          return (
            <li key={name}>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`} className={`${shape} transition-colors hover:bg-white hover:text-ink`}>{icon}</a>
              ) : (
                <span className={`${shape} opacity-60`} role="img" aria-label={`${name}, coming soon`} title={`${name}: coming soon`}>{icon}</span>
              )}
            </li>
          );
        })}
      </ul>
      {anyMissing && <p className="mt-3 text-sm opacity-75">Social links coming soon.</p>}
    </div>
  );
}
