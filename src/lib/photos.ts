export type Photo = {
  src: string;
  alt: string;
};

// Your files are named "nooshmak (1).jpg" ... "nooshmak (6).jpg" with a
// literal space before the parenthesis, so the space is URL-encoded here.
// If you ever rename them to e.g. "nooshmak-1.jpg", just drop the %20.
export const photos: Photo[] = Array.from({ length: 6 }, (_, i) => ({
  src: `/images/nooshmak%20(${i + 1}).jpg`,
  alt: "Nooshmak, a small orange cat",
}));
