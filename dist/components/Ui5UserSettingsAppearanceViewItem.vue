<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserSettingsAppearanceViewItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserSettingsAppearanceViewItemProps {
  itemKey?: string;
  text?: string;
  icon?: string;
  colorScheme?: string;


}

const props = defineProps<Ui5UserSettingsAppearanceViewItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const itemKeyVal = props.itemKey;
  const textVal = props.text;
  const iconVal = props.icon;
  const colorSchemeVal = props.colorScheme;

  if (elementRef.value) {
    if (itemKeyVal !== undefined) {
      (elementRef.value as any)['itemKey'] = itemKeyVal;
    }
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (colorSchemeVal !== undefined) {
      (elementRef.value as any)['colorScheme'] = colorSchemeVal;
    }
  }
});
</script>

<template>
  <ui5-user-settings-appearance-view-item
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-user-settings-appearance-view-item>
</template>
