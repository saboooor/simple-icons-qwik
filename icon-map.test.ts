import { expect, test } from 'vite-plus/test';
import * as icons from 'simple-icons';
import { iconMap } from './icon-map';
import pkg from './package.json';

test('only the si prefix changes case, including after a digit', () => {
  const { components, aliases } = iconMap();
  expect(components.get('SiActivision')).toBe(icons.siActivision);
  expect(components.get('Si99designs')).toBe(icons.si99designs);
  expect(aliases.get('SiActiviSion')).toBe('SiActivision');
  expect(aliases.get('Si99deSigns')).toBe('Si99designs');
});

test('every upstream and legacy spelling resolves to the original icon', () => {
  const { components, aliases } = iconMap();
  const missing = Object.entries(icons).filter(([key, icon]) => {
    const name = 'S' + key.slice(1);
    const previous = key.replace(/si/g, 'Si');
    return (
      components.get(name) !== icon ||
      components.get(aliases.get(previous) ?? previous) !== icon
    );
  });
  expect(missing).toEqual([]);
  expect(components.size).toBe(Object.keys(icons).length);
});

test('direct imports share one module even for names differing only in case', () => {
  const { components, aliases } = iconMap();
  const names = [...components.keys()];
  expect(new Set(names.map((name) => name.toLowerCase())).size).toBe(
    names.length
  );
  const subpaths = Object.fromEntries(
    Object.entries(pkg.exports).filter(
      ([key]) => key.startsWith('./icons/') && key !== './icons/*'
    )
  );
  const expected = Object.fromEntries(
    [...aliases].map(([name, component]) => [
      `./icons/${name}`,
      pkg.exports['./icons/*'].replace('*', component),
    ])
  );
  expect(subpaths).toEqual(expected);
});
