<script setup lang="ts">
import type { PrimitiveProps } from 'radix-vue';

import type { HTMLAttributes } from 'vue';

import type { SidebarMenuButtonVariants } from '.';

import { cn } from '@web/utils';

import { Primitive } from 'radix-vue';

import { sidebarMenuButtonVariants } from '.';

export interface SidebarMenuButtonProps extends PrimitiveProps {
  class?: HTMLAttributes['class'];
  isActive?: boolean;
  size?: SidebarMenuButtonVariants['size'];
  variant?: SidebarMenuButtonVariants['variant'];
}

const props = withDefaults(defineProps<SidebarMenuButtonProps>(), {
  as: 'button',
  variant: 'default',
  size: 'default',
});
</script>

<template>
  <Primitive
    data-sidebar="menu-button"
    :data-size="size"
    :data-active="isActive"
    :class="cn(sidebarMenuButtonVariants({ variant, size }), props.class)"
    :as="as"
    :as-child="asChild"
    v-bind="$attrs"
  >
    <slot></slot>
  </Primitive>
</template>
