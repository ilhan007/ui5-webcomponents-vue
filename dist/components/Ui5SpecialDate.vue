<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/SpecialCalendarDate.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SpecialDateProps {
  value?: string;
  type?: any;


}

const props = defineProps<Ui5SpecialDateProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const valueVal = props.value;
  const typeVal = props.type;

  if (elementRef.value) {
    if (valueVal !== undefined) {
      (elementRef.value as any)['value'] = valueVal;
    }
    if (typeVal !== undefined) {
      (elementRef.value as any)['type'] = typeVal;
    }
  }
});
</script>

<template>
  <ui5-special-date
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-special-date>
</template>
