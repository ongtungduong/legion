// Legion registers its local hook scripts directly or through bash.
export function commandHooks(config) {
  const result = [];
  for (const [event, groups] of Object.entries(config?.hooks ?? {})) {
    if (!Array.isArray(groups)) continue;
    for (const group of groups) {
      if (!Array.isArray(group?.hooks)) continue;
      for (const hook of group.hooks) {
        if (hook?.type !== 'command' || typeof hook.command !== 'string') continue;
        const match = hook.command.trim().match(/^(?:bash\s+)?("?)\$\{CLAUDE_PLUGIN_ROOT\}\/(hooks\/[\w.-]+)\1$/);
        if (match) result.push({ event, matcher: group.matcher, file: match[2] });
      }
    }
  }
  return result;
}
