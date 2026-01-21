<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/CalendarLegend.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5CalendarLegendProps {
  hideToday?: boolean;
  hideSelectedDay?: boolean;
  hideNonWorkingDay?: boolean;
  hideWorkingDay?: boolean;


}

const props = defineProps<Ui5CalendarLegendProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const hideTodayVal = props.hideToday;
  const hideSelectedDayVal = props.hideSelectedDay;
  const hideNonWorkingDayVal = props.hideNonWorkingDay;
  const hideWorkingDayVal = props.hideWorkingDay;

  if (elementRef.value) {
    if (hideTodayVal !== undefined) {
      (elementRef.value as any)['hideToday'] = hideTodayVal;
    }
    if (hideSelectedDayVal !== undefined) {
      (elementRef.value as any)['hideSelectedDay'] = hideSelectedDayVal;
    }
    if (hideNonWorkingDayVal !== undefined) {
      (elementRef.value as any)['hideNonWorkingDay'] = hideNonWorkingDayVal;
    }
    if (hideWorkingDayVal !== undefined) {
      (elementRef.value as any)['hideWorkingDay'] = hideWorkingDayVal;
    }
  }
});
</script>

<template>
  <ui5-calendar-legend
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-calendar-legend>
</template>
