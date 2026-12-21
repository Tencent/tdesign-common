const blankTargetRel = 'noopener noreferrer';

export function mergeRelForTargetBlank(target?: string, rel?: string): string | undefined {
  if (target !== '_blank') {
    return rel || undefined;
  }
  if (!rel) {
    return blankTargetRel;
  }
  const tokens = rel.split(/\s+/).filter(Boolean);
  for (const token of ['noopener', 'noreferrer']) {
    if (!tokens.includes(token)) {
      tokens.push(token);
    }
  }
  return tokens.join(' ');
}
