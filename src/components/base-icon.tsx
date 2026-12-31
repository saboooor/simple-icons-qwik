import { component$ } from '@qwik.dev/core';
import { renderIcon, type IconBrand, type IconProps } from './render-icon.js';

export type { IconProps };

export interface BaseIconProps extends Omit<IconProps, 'name'>, IconBrand {}

export const BaseIcon = component$(
  ({ name, legacyName, brandTitle, ...props }: BaseIconProps) =>
    renderIcon({ name, legacyName, brandTitle }, props)
);
