/** Adds the hosting sub-folder (used by GitHub Pages) to files in /public. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
