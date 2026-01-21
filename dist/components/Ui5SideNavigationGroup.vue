<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/SideNavigationGroup.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SideNavigationGroupProps {
  expanded?: boolean;
  text?: string | undefined;
  disabled?: boolean;
  tooltip?: string | undefined;


}

const props = defineProps<Ui5SideNavigationGroupProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const expandedVal = props.expanded;
  const textVal = props.text;
  const disabledVal = props.disabled;
  const tooltipVal = props.tooltip;

  if (elementRef.value) {
    if (expandedVal !== undefined) {
      (elementRef.value as any)['expanded'] = expandedVal;
    }
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
    }
  }
});
</script>

<template>
  <ui5-side-navigation-group
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-side-navigation-group>
</template>
