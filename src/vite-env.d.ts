declare module 'virtual:portfolio-assets' {
  export const assets: {
    photo: string | null;
    resume: string | null;
    screenshots: Record<string, string>;
  };
}
