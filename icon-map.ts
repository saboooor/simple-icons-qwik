import * as icons from 'simple-icons';

export function iconMap(input: Record<string, icons.SimpleIcon> = icons) {
  const components = new Map<string, icons.SimpleIcon>();
  const aliases = new Map<string, string>();

  for (const [key, icon] of Object.entries(input)) {
    const name = key.replace(/^si/, 'Si');
    components.set(name, icon);
    // Earlier versions also uppercased occurrences of "si" inside the brand.
    const previous = key.replace(/si/g, 'Si');
    if (previous !== name) aliases.set(previous, name);
  }

  return { components, aliases };
}
