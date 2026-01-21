<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/DateRangePicker.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5DaterangePickerProps {
  delimiter?: string;
  dateValue?: any;
  dateValueUTC?: any;
  startDateValue?: any;
  endDateValue?: any;
  value?: string;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  placeholder?: string | undefined;
  name?: string | undefined;
  hideWeekNumbers?: boolean;
  open?: boolean;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;
  primaryCalendarType?: "Gregorian" | "Islamic" | "Japanese" | "Buddhist" | "Persian" | undefined;
  secondaryCalendarType?: "Gregorian" | "Islamic" | "Japanese" | "Buddhist" | "Persian" | undefined;
  formatPattern?: string | undefined;
  displayFormat?: string | undefined;
  valueFormat?: string | undefined;
  minDate?: string;
  maxDate?: string;
  calendarWeekNumbering?: "Default" | "ISO_8601" | "MiddleEastern" | "WesternTraditional";
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onInput'?: (event: CustomEvent) => void;
  'onValue-state-change'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5DaterangePickerProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'input': [event: CustomEvent];
  'value-state-change': [event: CustomEvent];
  'open': [event: CustomEvent];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const delimiterVal = props.delimiter;
  const dateValueVal = props.dateValue;
  const dateValueUTCVal = props.dateValueUTC;
  const startDateValueVal = props.startDateValue;
  const endDateValueVal = props.endDateValue;
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const valueStateVal = props.valueState;
  const requiredVal = props.required;
  const disabledVal = props.disabled;
  const readonlyVal = props.readonly;
  const placeholderVal = props.placeholder;
  const nameVal = props.name;
  const hideWeekNumbersVal = props.hideWeekNumbers;
  const openVal = props.open;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;
  const primaryCalendarTypeVal = props.primaryCalendarType;
  const secondaryCalendarTypeVal = props.secondaryCalendarType;
  const formatPatternVal = props.formatPattern;
  const displayFormatVal = props.displayFormat;
  const valueFormatVal = props.valueFormat;
  const minDateVal = props.minDate;
  const maxDateVal = props.maxDate;
  const calendarWeekNumberingVal = props.calendarWeekNumbering;

  if (elementRef.value) {
    if (delimiterVal !== undefined) {
      (elementRef.value as any)['delimiter'] = delimiterVal;
    }
    if (dateValueVal !== undefined) {
      (elementRef.value as any)['dateValue'] = dateValueVal;
    }
    if (dateValueUTCVal !== undefined) {
      (elementRef.value as any)['dateValueUTC'] = dateValueUTCVal;
    }
    if (startDateValueVal !== undefined) {
      (elementRef.value as any)['startDateValue'] = startDateValueVal;
    }
    if (endDateValueVal !== undefined) {
      (elementRef.value as any)['endDateValue'] = endDateValueVal;
    }
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (readonlyVal !== undefined) {
      (elementRef.value as any)['readonly'] = readonlyVal;
    }
    if (placeholderVal !== undefined) {
      (elementRef.value as any)['placeholder'] = placeholderVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (hideWeekNumbersVal !== undefined) {
      (elementRef.value as any)['hideWeekNumbers'] = hideWeekNumbersVal;
    }
    if (openVal !== undefined) {
      (elementRef.value as any)['open'] = openVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (accessibleDescriptionVal !== undefined) {
      (elementRef.value as any)['accessibleDescription'] = accessibleDescriptionVal;
    }
    if (accessibleDescriptionRefVal !== undefined) {
      (elementRef.value as any)['accessibleDescriptionRef'] = accessibleDescriptionRefVal;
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
  <ui5-daterange-picker
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => emit('change', event)"
    @input="(event: CustomEvent) => {
      emit('input', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
    @value-state-change="(event: CustomEvent) => emit('value-state-change', event)"
    @open="(event: CustomEvent) => emit('open', event)"
    @close="(event: CustomEvent) => emit('close', event)"
  >
    <template v-if="$slots.valueStateMessage">
      <div slot="valueStateMessage" style="display: contents;">
        <slot name="valueStateMessage" />
      </div>
    </template>
    <slot />
  </ui5-daterange-picker>
</template>
