// Compare text only. Never run learner code or strip indentation from Python.
export function matchPractice(
  input: string,
  blank: readonly [string, string, string, string],
  mode: string,
): 'part' | 'full' | null {
  const [before, key, after] = blank;
  if (input.trim() === key) return 'part';
  const expected = before + key + after;
  const text = input.replace(/\r\n?/g, '\n').replace(/^\n+|\n+$/g, '');
  if (text === expected) return 'full';
  if (!expected.includes('\n') && text.trim() === expected) return 'full';
  // Only collapse token separators in simple unquoted commands.
  if (mode === 'shell' && /^[\w.:\- /]+$/.test(expected) && text.trim().replace(/[ \t]+/g, ' ') === expected)
    return 'full';
  return null;
}
