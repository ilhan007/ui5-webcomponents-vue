<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/SideNavigation.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SideNavigationProps {
  collapsed?: boolean;
  accessibleName?: string | undefined;

  'onSelection-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5SideNavigationProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'selection-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const collapsedVal = props.collapsed;
  const accessibleNameVal = props.accessibleName;

  if (elementRef.value) {
    if (collapsedVal !== undefined) {
      (elementRef.value as any)['collapsed'] = collapsedVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
  }
});
</script>

<template>
  <ui5-side-navigation
    ref="elementRef"
    v-on="$attrs"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
  >
    <template v-if="$slots.fixedItems">
      <div slot="fixedItems" style="display: contents;">
        <slot name="fixedItems" />
      </div>
    </template>
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <slot />
  </ui5-side-navigation>
</template>
