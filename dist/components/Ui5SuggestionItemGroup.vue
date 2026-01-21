<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/SuggestionItemGroup.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SuggestionItemGroupProps {
  headerText?: string | undefined;
  headerAccessibleName?: string | undefined;
  wrappingType?: "None" | "Normal";

  'onMove-over'?: (event: CustomEvent) => void;
  'onMove'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5SuggestionItemGroupProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'move-over': [event: CustomEvent];
  'move': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const headerTextVal = props.headerText;
  const headerAccessibleNameVal = props.headerAccessibleName;
  const wrappingTypeVal = props.wrappingType;

  if (elementRef.value) {
    if (headerTextVal !== undefined) {
      (elementRef.value as any)['headerText'] = headerTextVal;
    }
    if (headerAccessibleNameVal !== undefined) {
      (elementRef.value as any)['headerAccessibleName'] = headerAccessibleNameVal;
    }
    if (wrappingTypeVal !== undefined) {
      (elementRef.value as any)['wrappingType'] = wrappingTypeVal;
    }
  }
});
</script>

<template>
  <ui5-suggestion-item-group
    ref="elementRef"
    v-on="$attrs"
    @move-over="(event: CustomEvent) => emit('move-over', event)"
    @move="(event: CustomEvent) => emit('move', event)"
  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <slot />
  </ui5-suggestion-item-group>
</template>
