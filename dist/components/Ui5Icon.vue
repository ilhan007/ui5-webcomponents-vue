<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Icon.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5IconProps {
  design?: "Default" | "Positive" | "Negative" | "Critical" | "Information" | "Contrast" | "Neutral" | "NonInteractive";
  name?: string | undefined;
  accessibleName?: string | undefined;
  showTooltip?: boolean;
  mode?: "Image" | "Decorative" | "Interactive";

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5IconProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const designVal = props.design;
  const nameVal = props.name;
  const accessibleNameVal = props.accessibleName;
  const showTooltipVal = props.showTooltip;
  const modeVal = props.mode;

  if (elementRef.value) {
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (showTooltipVal !== undefined) {
      (elementRef.value as any)['showTooltip'] = showTooltipVal;
    }
    if (modeVal !== undefined) {
      (elementRef.value as any)['mode'] = modeVal;
    }
  }
});
</script>

<template>
  <ui5-icon
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <slot />
  </ui5-icon>
</template>
