<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/NotificationListItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5LiNotificationProps {
  wrappingType?: "None" | "Normal";
  state?: "None" | "Positive" | "Critical" | "Negative" | "Information";
  showClose?: boolean;
  importance?: "Standard" | "Important";
  titleText?: string | undefined;
  read?: boolean;
  loading?: boolean;
  loadingDelay?: number;

  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5LiNotificationProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const wrappingTypeVal = props.wrappingType;
  const stateVal = props.state;
  const showCloseVal = props.showClose;
  const importanceVal = props.importance;
  const titleTextVal = props.titleText;
  const readVal = props.read;
  const loadingVal = props.loading;
  const loadingDelayVal = props.loadingDelay;

  if (elementRef.value) {
    if (wrappingTypeVal !== undefined) {
      (elementRef.value as any)['wrappingType'] = wrappingTypeVal;
    }
    if (stateVal !== undefined) {
      (elementRef.value as any)['state'] = stateVal;
    }
    if (showCloseVal !== undefined) {
      (elementRef.value as any)['showClose'] = showCloseVal;
    }
    if (importanceVal !== undefined) {
      (elementRef.value as any)['importance'] = importanceVal;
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
  <ui5-li-notification
    ref="elementRef"
    v-on="$attrs"
    @close="(event: CustomEvent) => emit('close', event)"
  >
    <template v-if="$slots.avatar">
      <div slot="avatar" style="display: contents;">
        <slot name="avatar" />
      </div>
    </template>
    <template v-if="$slots.menu">
      <div slot="menu" style="display: contents;">
        <slot name="menu" />
      </div>
    </template>
    <template v-if="$slots.footnotes">
      <div slot="footnotes" style="display: contents;">
        <slot name="footnotes" />
      </div>
    </template>
    <slot />
  </ui5-li-notification>
</template>
