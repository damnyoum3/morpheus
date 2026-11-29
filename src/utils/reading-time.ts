/** Estimate reading time for mixed Chinese and Latin text. */
export function getReadingTime(body = ''): number {
  const chineseCharacters = (body.match(/[\u3400-\u9fff]/g) || []).length;
  const latinWords = body
    .replace(/[\u3400-\u9fff]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = chineseCharacters / 350 + latinWords / 220;
  return Math.max(1, Math.ceil(minutes));
}

/** Short label for post lists, e.g. "约 3 分钟". */
export function readingLabel(body = ''): string {
  return `约 ${getReadingTime(body)} 分钟`;
}
