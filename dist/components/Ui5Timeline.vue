<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/Timeline.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TimelineProps {
  layout?: "Vertical" | "Horizontal";
  accessibleName?: string | undefined;
  loading?: boolean;
  loadingDelay?: number;
  growing?: "Button" | "None" | "Scroll";

  'onLoad-more'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TimelineProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'load-more': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const layoutVal = props.layout;
  const accessibleNameVal = props.accessibleName;
  const loadingVal = props.loading;
  const loadingDelayVal = props.loadingDelay;
  const growingVal = props.growing;

  if (elementRef.value) {
    if (layoutVal !== undefined) {
      (elementRef.value as any)['layout'] = layoutVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (loadingVal !== undefined) {
      (elementRef.value as any)['loading'] = loadingVal;
    }
    if (loadingDelayVal !== undefined) {
      (elementRef.value as any)['loadingDelay'] = loadingDelayVal;
    }
    if (growingVal !== undefined) {
      (elementRef.value as any)['growing'] = growingVal;
    }
  }
});
</script>

<template>
  <ui5-timeline
    ref="elementRef"
    v-on="$attrs"
    @load-more="(event: CustomEvent) => emit('load-more', event)"
  >
    <slot />
  </ui5-timeline>
</template>
