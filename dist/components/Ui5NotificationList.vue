<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/NotificationList.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5NotificationListProps {
  noDataText?: string | undefined;

  'onItem-click'?: (event: CustomEvent) => void;
  'onItem-close'?: (event: CustomEvent) => void;
  'onItem-toggle'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5NotificationListProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'item-click': [event: CustomEvent];
  'item-close': [event: CustomEvent];
  'item-toggle': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const noDataTextVal = props.noDataText;

  if (elementRef.value) {
    if (noDataTextVal !== undefined) {
      (elementRef.value as any)['noDataText'] = noDataTextVal;
    }
  }
});
</script>

<template>
  <ui5-notification-list
    ref="elementRef"
    v-on="$attrs"
    @item-click="(event: CustomEvent) => emit('item-click', event)"
    @item-close="(event: CustomEvent) => emit('item-close', event)"
    @item-toggle="(event: CustomEvent) => emit('item-toggle', event)"
  >
    <slot />
  </ui5-notification-list>
</template>
