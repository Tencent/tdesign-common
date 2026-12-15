export function getRadiusVars() {
  return `
:root{
  --td-radius: .375rem; /* 6px */
  --td-radius-delta: .125rem; /* 2px */
  --td-radius-default: calc(var(--td-radius) - var(--td-radius-delta) - 1px); /* 3px */
}`;
}
