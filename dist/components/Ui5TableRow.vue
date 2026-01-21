<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableRow.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableRowProps {
  rowKey?: string | undefined;
  position?: number | undefined;
  interactive?: boolean;
  navigated?: boolean;
  movable?: boolean;


}

const props = defineProps<Ui5TableRowProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const rowKeyVal = props.rowKey;
  const positionVal = props.position;
  const interactiveVal = props.interactive;
  const navigatedVal = props.navigated;
  const movableVal = props.movable;

  if (elementRef.value) {
    if (rowKeyVal !== undefined) {
      (elementRef.value as any)['rowKey'] = rowKeyVal;
    }
    if (positionVal !== undefined) {
      (elementRef.value as any)['position'] = positionVal;
    }
    if (interactiveVal !== undefined) {
      (elementRef.value as any)['interactive'] = interactiveVal;
    }
    if (navigatedVal !== undefined) {
      (elementRef.value as any)['navigated'] = navigatedVal;
    }
    if (movableVal !== undefined) {
      (elementRef.value as any)['movable'] = movableVal;
    }
  }
});
</script>

<template>
  <ui5-table-row
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.actions">
      <div slot="actions" style="display: contents;">
        <slot name="actions" />
      </div>
    </template>
    <slot />
  </ui5-table-row>
</template>
