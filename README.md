<p align="center">
  <a href="https://github.com/qwikDev/qwik">
    <img alt="Qwik Logo" width="240" src="https://raw.githubusercontent.com/QwikDev/qwik/main/packages/docs/public/logos/qwik.svg" />
  </a>
</p>

<p align="center">
  Unofficial Simple icon library for Qwik applications.
</p>

<div align="center">

[![npm](https://img.shields.io/npm/v/simple-icons-qwik?color=blue)](https://www.npmjs.com/package/simple-icons-qwik)
![NPM Downloads](https://img.shields.io/npm/dw/simple-icons-qwik)
</div>

# Simple Icons Qwik

An unofficial implementation of the simple icon library for Qwik applications,

## Installation

```sh
pnpm add simple-icons-qwik
```

```sh
npm install simple-icons-qwik
```

```sh
yarn add simple-icons-qwik
```

```sh
bun add simple-icons-qwik
```

## Documentation

#### Include

For smaller client builds, import each icon directly. The Qwik v2 optimizer can emit chunks for unused icons when it processes the package root.

```ts
import SiActivision from 'simple-icons-qwik/icons/SiActivision';
```

The package root also supports named imports and namespace imports.

```ts
import { SiGoogle } from 'simple-icons-qwik';
```

```tsx
import { component$ } from '@qwik.dev/core';
import * as Icons from 'simple-icons-qwik';

export const App = component$(() => (
  <div>
    <Icons.SiGoogle />
    <Icons.SiDiscord />
  </div>
));
```

Use the upstream export name with an uppercase first letter. For example, `siActivision` becomes `SiActivision`. The older `SiActiviSion` import and `simple-SiActiviSion` class remain available.

This release uses Qwik v2. Install a compatible `@qwik.dev/core` peer in your app. CommonJS consumers need a Node release with synchronous ESM support (Node 20.19+, 22.12+ or a newer LTS).

#### Props

Each icon is a filled SVG. By default, `fill="currentColor"` makes it follow the surrounding text color. Set `color` to change the icon color. An explicit `fill`, including `none`, takes precedence. CSS classes and inline styles can override these SVG attributes. Use `fill="inherit"` to inherit a parent’s `fill` instead of its text color.

```tsx
<>
  <SiGoogle size="1em" color="#4285f4" role="img" title="Sign in with Google" />
  <SiGoogle class="brand" fill="rebeccapurple" title="" aria-hidden="true" />
</>
```

- `size` sets both dimensions to a number or an SVG length such as `1em`. It defaults to `24`.
- `class` accepts Qwik class lists, including arrays and conditional objects. It adds your classes alongside `simple` and the icon’s name classes, such as `simple-SiGoogle`.
- `stroke` adds an optional outline. `strokeWidth`, `strokeLinecap` and `strokeLinejoin` map to `stroke-width`, `stroke-linecap` and `stroke-linejoin`. Native SVG attributes take precedence if both spellings are supplied. Unset stroke options follow normal SVG defaults and CSS.
- Each icon includes a `<title>` with the brand name. Set `title` to replace it, or use `title=""` to suppress the tooltip. The optional `description` prop renders a `<desc>` element. Use `aria-hidden="true"` for decorative icons.
- `viewBox` defaults to `0 0 24 24`. A native SVG `name` leaves the brand classes intact. You can nest `<defs>` inside the icon to supply a gradient or other paint source for its path.

For icons mounted or switched on the client, use the text props above. Qwik 2.0.0-rc.6 can drop text inside slotted elements during client-side mounting.

`IconProps` also accepts Qwik SVG attributes and events such as `style`, `role` and `onClick$`.

## Local development

Run `vp install`, then `vp run build` to generate the icons and their declarations. Run `vp check` and `vp test run` to verify changes.

After generating the icons, run `vp run dev` for the local demo. Run `vp run build.demo` for its production client and server builds in `dist` and `server`. The library output stays in `lib`.

After updating the upstream package, `vp run build.icons` refreshes the generated modules and the exact alias paths in `package.json`. Keep the manifest changes with the dependency update. The generated source files stay outside version control.

## Community

Join the [Luminescent Discord server](https://discord.gg/sf5Hty88TR) for support for this unofficial package

## License

Simple Icons is licensed under the CC0 License
This library is licensed under [MIT License](https://github.com/LuminescentDev/simple-icons-qwik/blob/main/LICENSE 'https://github.com/LuminescentDev/simple-icons-qwik/blob/main/LICENSE').
