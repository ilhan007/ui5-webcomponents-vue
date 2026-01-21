<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Calendar.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5CalendarProps {
  selectionMode?: "Single" | "Multiple" | "Range";
  hideWeekNumbers?: boolean;
  primaryCalendarType?: "Gregorian" | "Islamic" | "Japanese" | "Buddhist" | "Persian" | undefined;
  secondaryCalendarType?: "Gregorian" | "Islamic" | "Japanese" | "Buddhist" | "Persian" | undefined;
  formatPattern?: string | undefined;
  displayFormat?: string | undefined;
  valueFormat?: string | undefined;
  minDate?: string;
  maxDate?: string;
  calendarWeekNumbering?: "Default" | "ISO_8601" | "MiddleEastern" | "WesternTraditional";

  'onSelection-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5CalendarProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'selection-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const selectionModeVal = props.selectionMode;
  const hideWeekNumbersVal = props.hideWeekNumbers;
  const primaryCalendarTypeVal = props.primaryCalendarType;
  const secondaryCalendarTypeVal = props.secondaryCalendarType;
  const formatPatternVal = props.formatPattern;
  const displayFormatVal = props.displayFormat;
  const valueFormatVal = props.valueFormat;
  const minDateVal = props.minDate;
  const maxDateVal = props.maxDate;
  const calendarWeekNumberingVal = props.calendarWeekNumbering;

  if (elementRef.value) {
    if (selectionModeVal !== undefined) {
      (elementRef.value as any)['selectionMode'] = selectionModeVal;
    }
    if (hideWeekNumbersVal !== undefined) {
      (elementRef.value as any)['hideWeekNumbers'] = hideWeekNumbersVal;
    }
    if (primaryCalendarTypeVal !== undefined) {
      (elementRef.value as any)['primaryCalendarType'] = primaryCalendarTypeVal;
    }
    if (secondaryCalendarTypeVal !== undefined) {
      (elementRef.value as any)['secondaryCalendarType'] = secondaryCalendarTypeVal;
    }
    if (formatPatternVal !== undefined) {
      (elementRef.value as any)['formatPattern'] = formatPatternVal;
    }
    if (displayFormatVal !== undefined) {
      (elementRef.value as any)['displayFormat'] = displayFormatVal;
    }
    if (valueFormatVal !== undefined) {
      (elementRef.value as any)['valueFormat'] = valueFormatVal;
    }
    if (minDateVal !== undefined) {
      (elementRef.value as any)['minDate'] = minDateVal;
    }
    if (maxDateVal !== undefined) {
      (elementRef.value as any)['maxDate'] = maxDateVal;
    }
    if (calendarWeekNumberingVal !== undefined) {
      (elementRef.value as any)['calendarWeekNumbering'] = calendarWeekNumberingVal;
    }
  }
});
</script>

<template>
  <ui5-calendar
    ref="elementRef"
    v-on="$attrs"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
  >
    <template v-if="$slots.calendarLegend">
      <div slot="calendarLegend" style="display: contents;">
        <slot name="calendarLegend" />
      </div>
    </template>
    <template v-if="$slots.specialDates">
      <div slot="specialDates" style="display: contents;">
        <slot name="specialDates" />
      </div>
    </template>
    <template v-if="$slots.disabledDates">
      <div slot="disabledDates" style="display: contents;">
        <slot name="disabledDates" />
      </div>
    </template>
    <slot />
  </ui5-calendar>
</template>
