<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/FormItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5FormItemProps {
  columnSpan?: number | undefined;


}

const props = defineProps<Ui5FormItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const columnSpanVal = props.columnSpan;

  if (elementRef.value) {
    if (columnSpanVal !== undefined) {
      (elementRef.value as any)['columnSpan'] = columnSpanVal;
    }
  }
});
</script>

<template>
  <ui5-form-item
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.labelContent">
      <div slot="labelContent" style="display: contents;">
        <slot name="labelContent" />
      </div>
    </template>
    <slot />
  </ui5-form-item>
</template>
