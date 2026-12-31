import { component$, type JSXOutput } from '@qwik.dev/core';
import { renderToString } from '@qwik.dev/core/server';
import { expect, test } from 'vite-plus/test';
import { renderIcon, type IconProps } from './render-icon';

// Match the generated component boundary without requiring generated modules.
const Example = component$((props: IconProps) =>
  renderIcon(
    {
      name: 'Si99designs',
      legacyName: 'Si99deSigns',
      brandTitle: '99designs',
      path: 'M0 0h8',
    },
    props
  )
);

async function svgFor(icon: JSXOutput) {
  const { html } = await renderToString(icon, { containerTagName: 'div' });
  // Unprojected children can also appear in Qwik's serialized HTML.
  return html.match(/<svg\b[\s\S]*?<\/svg>/)?.[0] ?? '';
}

test('native SVG names leave both brand classes intact', async () => {
  const svg = await svgFor(
    <Example
      name="company"
      class={['badge', { active: true, hidden: false }]}
      size="1em"
    />
  );
  expect(svg).toContain('name="company"');
  expect(svg).toContain(
    'class="simple simple-Si99designs simple-Si99deSigns badge active"'
  );
  expect(svg).toContain('width="1em"');
  expect(svg).toContain('height="1em"');
  expect(svg).toContain('viewBox="0 0 24 24"');
  expect(svg).toMatch(/<title\b[^>]*>99designs<\/title>/);
});

test('a custom viewBox and local paint definitions reach the brand path', async () => {
  const svg = await svgFor(
    <Example viewBox="-1 -1 26 26" fill="url(#paint)" aria-describedby="help">
      <desc id="help">Design studio</desc>
      <defs>
        <linearGradient id="paint">
          <stop offset="0%" stop-color="blue" />
        </linearGradient>
      </defs>
    </Example>
  );
  expect(svg).toContain('viewBox="-1 -1 26 26"');
  expect(svg).toContain('fill="url(#paint)"');
  expect(svg).toContain('aria-describedby="help"');
  expect(svg).toMatch(/<desc\b[^>]*id="help"[^>]*>Design studio<\/desc>/);
  expect(svg).toMatch(/<linearGradient\b[^>]*id="paint"/);
  expect(svg.match(/<(?:title|desc|defs|path)\b/g)).toEqual([
    '<title',
    '<desc',
    '<defs',
    '<path',
  ]);
  expect(svg).toContain('d="M0 0h8"');
});

test('custom text replaces the brand title and escapes user content', async () => {
  const svg = await svgFor(
    <Example title="A & B" description={'Design <3'} role="img" />
  );
  expect(svg).toMatch(/<title\b[^>]*>A &amp; B<\/title>/);
  expect(svg).toMatch(/<desc\b[^>]*>Design &lt;3<\/desc>/);
  expect(svg.match(/<title\b/g)).toHaveLength(1);
  expect(svg).not.toMatch(/<svg\b[^>]*\s(?:title|description)=/);
});

test('an empty title suppresses the native tooltip on decorative icons', async () => {
  const svg = await svgFor(<Example title="" aria-hidden="true" />);
  expect(svg).not.toContain('<title');
  expect(svg).toContain('aria-hidden="true"');
  expect(svg).toContain('d="M0 0h8"');
});
