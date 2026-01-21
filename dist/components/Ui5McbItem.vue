<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/MultiComboBoxItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5McbItemProps {
  selected?: boolean;
  text?: string | undefined;
  additionalText?: string | undefined;


}

const props = defineProps<Ui5McbItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const selectedVal = props.selected;
  const textVal = props.text;
  const additionalTextVal = props.additionalText;

  if (elementRef.value) {
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (additionalTextVal !== undefined) {
      (elementRef.value as any)['additionalText'] = additionalTextVal;
    }
  }
});
</script>

<template>
  <ui5-mcb-item
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-mcb-item>
</template>
