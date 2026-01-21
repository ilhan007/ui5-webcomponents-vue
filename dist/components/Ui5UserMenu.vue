<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserMenu.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserMenuProps {
  open?: boolean;
  opener?: string | HTMLElement | null | undefined;
  showManageAccount?: boolean;
  showOtherAccounts?: boolean;
  showEditAccounts?: boolean;
  showEditButton?: boolean;
  modelValue?: boolean;
  'onAvatar-click'?: (event: CustomEvent) => void;
  'onManage-account-click'?: (event: CustomEvent) => void;
  'onEdit-accounts-click'?: (event: CustomEvent) => void;
  'onChange-account'?: (event: CustomEvent) => void;
  'onItem-click'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
  'onSign-out-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5UserMenuProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'avatar-click': [event: CustomEvent];
  'manage-account-click': [event: CustomEvent];
  'edit-accounts-click': [event: CustomEvent];
  'change-account': [event: CustomEvent];
  'item-click': [event: CustomEvent];
  'open': [event: CustomEvent];
  'close': [event: CustomEvent];
  'sign-out-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modelVal = props.modelValue;
  const openProp = props.open;
  const openValue = openProp !== undefined ? openProp : modelVal;
  const openerVal = props.opener;
  const showManageAccountVal = props.showManageAccount;
  const showOtherAccountsVal = props.showOtherAccounts;
  const showEditAccountsVal = props.showEditAccounts;
  const showEditButtonVal = props.showEditButton;

  if (elementRef.value) {
    if (openValue !== undefined) {
      (elementRef.value as any)['open'] = openValue;
    }
    if (openerVal !== undefined) {
      (elementRef.value as any)['opener'] = openerVal;
    }
    if (showManageAccountVal !== undefined) {
      (elementRef.value as any)['showManageAccount'] = showManageAccountVal;
    }
    if (showOtherAccountsVal !== undefined) {
      (elementRef.value as any)['showOtherAccounts'] = showOtherAccountsVal;
    }
    if (showEditAccountsVal !== undefined) {
      (elementRef.value as any)['showEditAccounts'] = showEditAccountsVal;
    }
    if (showEditButtonVal !== undefined) {
      (elementRef.value as any)['showEditButton'] = showEditButtonVal;
    }
  }
});
</script>

<template>
  <ui5-user-menu
    ref="elementRef"
    v-on="$attrs"
    @avatar-click="(event: CustomEvent) => emit('avatar-click', event)"
    @manage-account-click="(event: CustomEvent) => emit('manage-account-click', event)"
    @edit-accounts-click="(event: CustomEvent) => emit('edit-accounts-click', event)"
    @change-account="(event: CustomEvent) => emit('change-account', event)"
    @item-click="(event: CustomEvent) => emit('item-click', event)"
    @open="(event: CustomEvent) => emit('open', event)"
    @close="(event: CustomEvent) => {
      emit('close', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['open']);
      }
    }"
    @sign-out-click="(event: CustomEvent) => emit('sign-out-click', event)"
  >
    <template v-if="$slots.accounts">
      <div slot="accounts" style="display: contents;">
        <slot name="accounts" />
      </div>
    </template>
    <slot />
  </ui5-user-menu>
</template>
