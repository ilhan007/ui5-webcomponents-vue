<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/CalendarDateRange.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5DateRangeProps {
  startValue?: string;
  endValue?: string;


}

const props = defineProps<Ui5DateRangeProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const startValueVal = props.startValue;
  const endValueVal = props.endValue;

  if (elementRef.value) {
    if (startValueVal !== undefined) {
      (elementRef.value as any)['startValue'] = startValueVal;
    }
    if (endValueVal !== undefined) {
      (elementRef.value as any)['endValue'] = endValueVal;
    }
  }
});
</script>

<template>
  <ui5-date-range
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-date-range>
</template>
