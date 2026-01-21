<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/ShellBarSearch.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ShellbarSearchProps {
  autoOpen?: boolean;
  loading?: boolean;
  noTypeahead?: boolean;
  open?: boolean;
  showClearIcon?: boolean;
  value?: string;
  placeholder?: string | undefined;
  accessibleName?: string | undefined;
  accessibleDescription?: string | undefined;
  scopeValue?: string | undefined;
  modelValue?: string;
  'onOpen'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
  'onInput'?: (event: CustomEvent) => void;
  'onScope-change'?: (event: CustomEvent) => void;
  'onSearch'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ShellbarSearchProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'open': [event: CustomEvent];
  'close': [event: CustomEvent];
  'input': [event: CustomEvent];
  'scope-change': [event: CustomEvent];
  'search': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const autoOpenVal = props.autoOpen;
  const loadingVal = props.loading;
  const noTypeaheadVal = props.noTypeahead;
  const openVal = props.open;
  const showClearIconVal = props.showClearIcon;
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const placeholderVal = props.placeholder;
  const accessibleNameVal = props.accessibleName;
  const accessibleDescriptionVal = props.accessibleDescription;
  const scopeValueVal = props.scopeValue;

  if (elementRef.value) {
    if (autoOpenVal !== undefined) {
      (elementRef.value as any)['autoOpen'] = autoOpenVal;
    }
    if (loadingVal !== undefined) {
      (elementRef.value as any)['loading'] = loadingVal;
    }
    if (noTypeaheadVal !== undefined) {
      (elementRef.value as any)['noTypeahead'] = noTypeaheadVal;
    }
    if (openVal !== undefined) {
      (elementRef.value as any)['open'] = openVal;
    }
    if (showClearIconVal !== undefined) {
      (elementRef.value as any)['showClearIcon'] = showClearIconVal;
    }
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (placeholderVal !== undefined) {
      (elementRef.value as any)['placeholder'] = placeholderVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleDescriptionVal !== undefined) {
      (elementRef.value as any)['accessibleDescription'] = accessibleDescriptionVal;
    }
    if (scopeValueVal !== undefined) {
      (elementRef.value as any)['scopeValue'] = scopeValueVal;
    }
  }
});
</script>

<template>
  <ui5-shellbar-search
    ref="elementRef"
    v-on="$attrs"
    @open="(event: CustomEvent) => emit('open', event)"
    @close="(event: CustomEvent) => emit('close', event)"
    @input="(event: CustomEvent) => {
      emit('input', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
    @scope-change="(event: CustomEvent) => emit('scope-change', event)"
    @search="(event: CustomEvent) => emit('search', event)"
  >
    <template v-if="$slots.action">
      <div slot="action" style="display: contents;">
        <slot name="action" />
      </div>
    </template>
    <template v-if="$slots.illustration">
      <div slot="illustration" style="display: contents;">
        <slot name="illustration" />
      </div>
    </template>
    <template v-if="$slots.messageArea">
      <div slot="messageArea" style="display: contents;">
        <slot name="messageArea" />
      </div>
    </template>
    <template v-if="$slots.scopes">
      <div slot="scopes" style="display: contents;">
        <slot name="scopes" />
      </div>
    </template>
    <template v-if="$slots.filterButton">
      <div slot="filterButton" style="display: contents;">
        <slot name="filterButton" />
      </div>
    </template>
    <slot />
  </ui5-shellbar-search>
</template>
