<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserSettingsAppearanceView.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserSettingsAppearanceViewProps {
  text?: string | undefined;
  selected?: boolean;
  secondary?: boolean;

  'onSelection-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5UserSettingsAppearanceViewProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'selection-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const selectedVal = props.selected;
  const secondaryVal = props.secondary;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (secondaryVal !== undefined) {
      (elementRef.value as any)['secondary'] = secondaryVal;
    }
  }
});
</script>

<template>
  <ui5-user-settings-appearance-view
    ref="elementRef"
    v-on="$attrs"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
  >
    <template v-if="$slots.additionalContent">
      <div slot="additionalContent" style="display: contents;">
        <slot name="additionalContent" />
      </div>
    </template>
    <slot />
  </ui5-user-settings-appearance-view>
</template>
