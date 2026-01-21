<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserSettingsItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserSettingsItemProps {
  text?: string;
  tooltip?: string;
  headerText?: string | undefined;
  selected?: boolean;
  disabled?: boolean;
  loading?: boolean;
  loadingReason?: string | undefined;
  icon?: string;
  accessibleName?: string | undefined;

  'onSelection-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5UserSettingsItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'selection-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const tooltipVal = props.tooltip;
  const headerTextVal = props.headerText;
  const selectedVal = props.selected;
  const disabledVal = props.disabled;
  const loadingVal = props.loading;
  const loadingReasonVal = props.loadingReason;
  const iconVal = props.icon;
  const accessibleNameVal = props.accessibleName;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
    }
    if (headerTextVal !== undefined) {
      (elementRef.value as any)['headerText'] = headerTextVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (loadingVal !== undefined) {
      (elementRef.value as any)['loading'] = loadingVal;
    }
    if (loadingReasonVal !== undefined) {
      (elementRef.value as any)['loadingReason'] = loadingReasonVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
  }
});
</script>

<template>
  <ui5-user-settings-item
    ref="elementRef"
    v-on="$attrs"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
  >
    <template v-if="$slots.tabs">
      <div slot="tabs" style="display: contents;">
        <slot name="tabs" />
      </div>
    </template>
    <slot />
  </ui5-user-settings-item>
</template>
