<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserSettingsAccountView.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserSettingsAccountViewProps {
  showManageAccount?: boolean;
  text?: string | undefined;
  selected?: boolean;
  secondary?: boolean;

  'onEdit-accounts-click'?: (event: CustomEvent) => void;
  'onManage-account-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5UserSettingsAccountViewProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'edit-accounts-click': [event: CustomEvent];
  'manage-account-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const showManageAccountVal = props.showManageAccount;
  const textVal = props.text;
  const selectedVal = props.selected;
  const secondaryVal = props.secondary;

  if (elementRef.value) {
    if (showManageAccountVal !== undefined) {
      (elementRef.value as any)['showManageAccount'] = showManageAccountVal;
    }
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
  <ui5-user-settings-account-view
    ref="elementRef"
    v-on="$attrs"
    @edit-accounts-click="(event: CustomEvent) => emit('edit-accounts-click', event)"
    @manage-account-click="(event: CustomEvent) => emit('manage-account-click', event)"
  >
    <template v-if="$slots.account">
      <div slot="account" style="display: contents;">
        <slot name="account" />
      </div>
    </template>
    <slot />
  </ui5-user-settings-account-view>
</template>
