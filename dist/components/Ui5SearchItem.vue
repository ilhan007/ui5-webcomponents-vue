<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/SearchItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SearchItemProps {
  text?: string | undefined;
  description?: string | undefined;
  icon?: string | undefined;
  selected?: boolean;
  deletable?: boolean;
  scopeName?: string | undefined;

  'onDelete'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5SearchItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'delete': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const descriptionVal = props.description;
  const iconVal = props.icon;
  const selectedVal = props.selected;
  const deletableVal = props.deletable;
  const scopeNameVal = props.scopeName;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (descriptionVal !== undefined) {
      (elementRef.value as any)['description'] = descriptionVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (deletableVal !== undefined) {
      (elementRef.value as any)['deletable'] = deletableVal;
    }
    if (scopeNameVal !== undefined) {
      (elementRef.value as any)['scopeName'] = scopeNameVal;
    }
  }
});
</script>

<template>
  <ui5-search-item
    ref="elementRef"
    v-on="$attrs"
    @delete="(event: CustomEvent) => emit('delete', event)"
  >
    <template v-if="$slots.image">
      <div slot="image" style="display: contents;">
        <slot name="image" />
      </div>
    </template>
    <template v-if="$slots.actions">
      <div slot="actions" style="display: contents;">
        <slot name="actions" />
      </div>
    </template>
    <slot />
  </ui5-search-item>
</template>
