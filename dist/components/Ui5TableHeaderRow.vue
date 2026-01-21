<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableHeaderRow.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableHeaderRowProps {
  sticky?: boolean;


}

const props = defineProps<Ui5TableHeaderRowProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const stickyVal = props.sticky;

  if (elementRef.value) {
    if (stickyVal !== undefined) {
      (elementRef.value as any)['sticky'] = stickyVal;
    }
  }
});
</script>

<template>
  <ui5-table-header-row
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-table-header-row>
</template>
