<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Card.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5CardProps {
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  loading?: boolean;
  loadingDelay?: number;


}

const props = defineProps<Ui5CardProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const loadingVal = props.loading;
  const loadingDelayVal = props.loadingDelay;

  if (elementRef.value) {
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (loadingVal !== undefined) {
      (elementRef.value as any)['loading'] = loadingVal;
    }
    if (loadingDelayVal !== undefined) {
      (elementRef.value as any)['loadingDelay'] = loadingDelayVal;
    }
  }
});
</script>

<template>
  <ui5-card
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <slot />
  </ui5-card>
</template>
