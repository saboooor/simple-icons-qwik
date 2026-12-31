import { component$, Slot, type SVGProps } from '@qwik.dev/core';

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  'width' | 'height' | 'class'
> {
  size?: number;
  class?: string;
  strokeWidth?: SVGProps<SVGSVGElement>['stroke-width'];
  strokeLinecap?: SVGProps<SVGSVGElement>['stroke-linecap'];
  strokeLinejoin?: SVGProps<SVGSVGElement>['stroke-linejoin'];
}

export interface BaseIconProps extends IconProps {
  name: string;
  legacyName?: string;
  brandTitle?: string;
}

export const BaseIcon = component$(
  ({
    name,
    legacyName,
    brandTitle,
    size = 24,
    class: className,
    fill = 'currentColor',
    strokeWidth,
    strokeLinecap,
    strokeLinejoin,
    'stroke-width': nativeStrokeWidth,
    'stroke-linecap': nativeStrokeLinecap,
    'stroke-linejoin': nativeStrokeLinejoin,
    ...restProps
  }: BaseIconProps) => {
    return (
      <svg
        {...restProps}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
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
        {brandTitle && <title>{brandTitle}</title>}
        <Slot />
      </svg>
    );
  }
);
