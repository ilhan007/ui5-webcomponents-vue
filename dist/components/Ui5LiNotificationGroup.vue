<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/NotificationListGroupItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5LiNotificationGroupProps {
  collapsed?: boolean;
  growing?: "Button" | "None";
  titleText?: string | undefined;
  read?: boolean;
  loading?: boolean;
  loadingDelay?: number;

  'onToggle'?: (event: CustomEvent) => void;
  'onLoad-more'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5LiNotificationGroupProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'toggle': [event: CustomEvent];
  'load-more': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const collapsedVal = props.collapsed;
  const growingVal = props.growing;
  const titleTextVal = props.titleText;
  const readVal = props.read;
  const loadingVal = props.loading;
  const loadingDelayVal = props.loadingDelay;

  if (elementRef.value) {
    if (collapsedVal !== undefined) {
      (elementRef.value as any)['collapsed'] = collapsedVal;
    }
    if (growingVal !== undefined) {
      (elementRef.value as any)['growing'] = growingVal;
    }
    if (titleTextVal !== undefined) {
      (elementRef.value as any)['titleText'] = titleTextVal;
    }
    if (readVal !== undefined) {
      (elementRef.value as any)['read'] = readVal;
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
  <ui5-li-notification-group
    ref="elementRef"
    v-on="$attrs"
    @toggle="(event: CustomEvent) => emit('toggle', event)"
    @load-more="(event: CustomEvent) => emit('load-more', event)"
  >
    <slot />
  </ui5-li-notification-group>
</template>
