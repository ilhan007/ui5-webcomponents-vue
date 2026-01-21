<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/CalendarLegendItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5CalendarLegendItemProps {
  text?: string | undefined;
  type?: any;


}

const props = defineProps<Ui5CalendarLegendItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const typeVal = props.type;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (typeVal !== undefined) {
      (elementRef.value as any)['type'] = typeVal;
    }
  }
});
</script>

<template>
  <ui5-calendar-legend-item
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-calendar-legend-item>
</template>
