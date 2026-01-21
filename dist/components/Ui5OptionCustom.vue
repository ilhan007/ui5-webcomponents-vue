<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/OptionCustom.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5OptionCustomProps {
  displayText?: string | undefined;
  value?: string | undefined;
  tooltip?: string | undefined;
  selected?: boolean;


}

const props = defineProps<Ui5OptionCustomProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const displayTextVal = props.displayText;
  const valueVal = props.value;
  const tooltipVal = props.tooltip;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (displayTextVal !== undefined) {
      (elementRef.value as any)['displayText'] = displayTextVal;
    }
    if (valueVal !== undefined) {
      (elementRef.value as any)['value'] = valueVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
  }
});
</script>

<template>
  <ui5-option-custom
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-option-custom>
</template>
