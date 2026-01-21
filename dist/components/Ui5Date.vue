<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/CalendarDate.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5DateProps {
  value?: string;


}

const props = defineProps<Ui5DateProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const valueVal = props.value;

  if (elementRef.value) {
    if (valueVal !== undefined) {
      (elementRef.value as any)['value'] = valueVal;
    }
  }
});
</script>

<template>
  <ui5-date
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-date>
</template>
