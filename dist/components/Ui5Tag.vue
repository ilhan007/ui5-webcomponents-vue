<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Tag.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TagProps {
  design?: "Positive" | "Negative" | "Critical" | "Information" | "Neutral" | "Set1" | "Set2";
  colorScheme?: string;
  hideStateIcon?: boolean;
  interactive?: boolean;
  wrappingType?: "None" | "Normal";
  size?: "S" | "L";

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TagProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const designVal = props.design;
  const colorSchemeVal = props.colorScheme;
  const hideStateIconVal = props.hideStateIcon;
  const interactiveVal = props.interactive;
  const wrappingTypeVal = props.wrappingType;
  const sizeVal = props.size;

  if (elementRef.value) {
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (colorSchemeVal !== undefined) {
      (elementRef.value as any)['colorScheme'] = colorSchemeVal;
    }
    if (hideStateIconVal !== undefined) {
      (elementRef.value as any)['hideStateIcon'] = hideStateIconVal;
    }
    if (interactiveVal !== undefined) {
      (elementRef.value as any)['interactive'] = interactiveVal;
    }
    if (wrappingTypeVal !== undefined) {
      (elementRef.value as any)['wrappingType'] = wrappingTypeVal;
    }
    if (sizeVal !== undefined) {
      (elementRef.value as any)['size'] = sizeVal;
    }
  }
});
</script>

<template>
  <ui5-tag
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <template v-if="$slots.icon">
      <div slot="icon" style="display: contents;">
        <slot name="icon" />
      </div>
    </template>
    <slot />
  </ui5-tag>
</template>
