export async function verifyPassword(input: string): Promise<boolean> {
  const expected = process.env.LINKS_PASSWORD;
  if (!expected) return false;
  // constant-time-ish compare
  if (input.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < input.length; i++) {
    diff |= input.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}
