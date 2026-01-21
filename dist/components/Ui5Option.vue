<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Option.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5OptionProps {
  value?: string | undefined;
  icon?: string | undefined;
  additionalText?: string | undefined;
  tooltip?: string | undefined;
  selected?: boolean;


}

const props = defineProps<Ui5OptionProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const valueVal = props.value;
  const iconVal = props.icon;
  const additionalTextVal = props.additionalText;
  const tooltipVal = props.tooltip;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (valueVal !== undefined) {
      (elementRef.value as any)['value'] = valueVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (additionalTextVal !== undefined) {
      (elementRef.value as any)['additionalText'] = additionalTextVal;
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
  <ui5-option
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-option>
</template>
