// Split tabs follow their first OpenCode pane, regardless of keyboard focus.
export function sessionNames(spaces, panes) {
  const names = [];
  for (const space of spaces) {
    for (const tab of space.tabs) {
      const pane = panes.find(p => p.tab === tab.id && p.terminal &&
        (p.app === "opencode" || p.program?.key === "opencode"));
      if (!pane?.title?.startsWith("OC | ")) continue;
      const name = pane.title.slice(5).trim();
      if (name && tab.name !== name) names.push({ id: tab.id, name });
    }
  }
  return names;
}
