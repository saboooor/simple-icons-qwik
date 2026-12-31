import { Slot, type JSXOutput, type SVGProps } from '@qwik.dev/core';

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  'width' | 'height'
> {
  size?: number | string;
  title?: string;
  description?: string;
  strokeWidth?: SVGProps<SVGSVGElement>['stroke-width'];
  strokeLinecap?: SVGProps<SVGSVGElement>['stroke-linecap'];
  strokeLinejoin?: SVGProps<SVGSVGElement>['stroke-linejoin'];
}

export interface IconBrand {
  name: string;
  legacyName?: string;
  brandTitle?: string;
}

// Keep the generated brand separate from native SVG attributes such as name.
export function renderIcon(
  { name, legacyName, brandTitle, path }: IconBrand & { path?: string },
  {
    size = 24,
    class: className,
    title = brandTitle,
    description,
    viewBox = '0 0 24 24',
    fill = 'currentColor',
    strokeWidth,
    strokeLinecap,
    strokeLinejoin,
    'stroke-width': nativeStrokeWidth,
    'stroke-linecap': nativeStrokeLinecap,
    'stroke-linejoin': nativeStrokeLinejoin,
    ...restProps
  }: IconProps
): JSXOutput {
  return (
    <svg
      {...restProps}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={size}
      height={size}
      fill={fill}
      stroke-width={nativeStrokeWidth ?? strokeWidth}
      stroke-linecap={nativeStrokeLinecap ?? strokeLinecap}
      stroke-linejoin={nativeStrokeLinejoin ?? strokeLinejoin}
      class={[
        'simple',
        `simple-${name}`,
        legacyName && `simple-${legacyName}`,
        className,
      ]}
    >
      {title && <title>{title}</title>}
      {description && <desc>{description}</desc>}
      <Slot />
      {path && <path d={path} />}
    </svg>
  );
}
