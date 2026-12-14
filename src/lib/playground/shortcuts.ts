export function allowsPlaygroundShortcut(event: KeyboardEvent): boolean {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return false;
  const target = event.target;
  return !(target instanceof Element && target.closest(
    "button, a[href], input, textarea, select, [contenteditable]:not([contenteditable='false']), [role='button'], [role='slider']",
  ));
}
