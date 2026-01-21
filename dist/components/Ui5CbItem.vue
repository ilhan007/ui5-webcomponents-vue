<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ComboBoxItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5CbItemProps {
  text?: string | undefined;
  additionalText?: string | undefined;


}

const props = defineProps<Ui5CbItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const additionalTextVal = props.additionalText;

  if (elementRef.value) {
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
  <ui5-cb-item
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-cb-item>
</template>
