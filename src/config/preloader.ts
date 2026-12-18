export const preloader = {
  enabled: true,
  oncePerTab: true,
  storageKey: "bouwwerk-preloader-completed",
  forceReplay:
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_PRELOADER_REPLAY === "true",
  maxMs: 5000,
  metadataBudgetMs: 800,
  entranceSeconds: 0.75,
  holdSeconds: 0.2,
  exitSeconds: 0.5,
  curtainSeconds: 0.85,
  barPixels: 2,
};
