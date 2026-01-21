<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/ShellBar.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ShellbarProps {
  hideSearchButton?: boolean;
  disableSearchCollapse?: boolean;
  primaryTitle?: string | undefined;
  secondaryTitle?: string | undefined;
  notificationsCount?: string | undefined;
  showNotifications?: boolean;
  showProductSwitch?: boolean;
  showSearchField?: boolean;
  accessibilityAttributes?: any;
  logoDomRef?: any;
  notificationsDomRef?: any;
  overflowDomRef?: any;
  profileDomRef?: any;
  productSwitchDomRef?: any;

  'onNotifications-click'?: (event: CustomEvent) => void;
  'onProfile-click'?: (event: CustomEvent) => void;
  'onProduct-switch-click'?: (event: CustomEvent) => void;
  'onLogo-click'?: (event: CustomEvent) => void;
  'onMenu-item-click'?: (event: CustomEvent) => void;
  'onSearch-button-click'?: (event: CustomEvent) => void;
  'onSearch-field-toggle'?: (event: CustomEvent) => void;
  'onSearch-field-clear'?: (event: CustomEvent) => void;
  'onContent-item-visibility-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ShellbarProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'notifications-click': [event: CustomEvent];
  'profile-click': [event: CustomEvent];
  'product-switch-click': [event: CustomEvent];
  'logo-click': [event: CustomEvent];
  'menu-item-click': [event: CustomEvent];
  'search-button-click': [event: CustomEvent];
  'search-field-toggle': [event: CustomEvent];
  'search-field-clear': [event: CustomEvent];
  'content-item-visibility-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const hideSearchButtonVal = props.hideSearchButton;
  const disableSearchCollapseVal = props.disableSearchCollapse;
  const primaryTitleVal = props.primaryTitle;
  const secondaryTitleVal = props.secondaryTitle;
  const notificationsCountVal = props.notificationsCount;
  const showNotificationsVal = props.showNotifications;
  const showProductSwitchVal = props.showProductSwitch;
  const showSearchFieldVal = props.showSearchField;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const logoDomRefVal = props.logoDomRef;
  const notificationsDomRefVal = props.notificationsDomRef;
  const overflowDomRefVal = props.overflowDomRef;
  const profileDomRefVal = props.profileDomRef;
  const productSwitchDomRefVal = props.productSwitchDomRef;

  if (elementRef.value) {
    if (hideSearchButtonVal !== undefined) {
      (elementRef.value as any)['hideSearchButton'] = hideSearchButtonVal;
    }
    if (disableSearchCollapseVal !== undefined) {
      (elementRef.value as any)['disableSearchCollapse'] = disableSearchCollapseVal;
    }
    if (primaryTitleVal !== undefined) {
      (elementRef.value as any)['primaryTitle'] = primaryTitleVal;
    }
    if (secondaryTitleVal !== undefined) {
      (elementRef.value as any)['secondaryTitle'] = secondaryTitleVal;
    }
    if (notificationsCountVal !== undefined) {
      (elementRef.value as any)['notificationsCount'] = notificationsCountVal;
    }
    if (showNotificationsVal !== undefined) {
      (elementRef.value as any)['showNotifications'] = showNotificationsVal;
    }
    if (showProductSwitchVal !== undefined) {
      (elementRef.value as any)['showProductSwitch'] = showProductSwitchVal;
    }
    if (showSearchFieldVal !== undefined) {
      (elementRef.value as any)['showSearchField'] = showSearchFieldVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
    if (logoDomRefVal !== undefined) {
      (elementRef.value as any)['logoDomRef'] = logoDomRefVal;
    }
    if (notificationsDomRefVal !== undefined) {
      (elementRef.value as any)['notificationsDomRef'] = notificationsDomRefVal;
    }
    if (overflowDomRefVal !== undefined) {
      (elementRef.value as any)['overflowDomRef'] = overflowDomRefVal;
    }
    if (profileDomRefVal !== undefined) {
      (elementRef.value as any)['profileDomRef'] = profileDomRefVal;
    }
    if (productSwitchDomRefVal !== undefined) {
      (elementRef.value as any)['productSwitchDomRef'] = productSwitchDomRefVal;
    }
  }
});
</script>

<template>
  <ui5-shellbar
    ref="elementRef"
    v-on="$attrs"
    @notifications-click="(event: CustomEvent) => emit('notifications-click', event)"
    @profile-click="(event: CustomEvent) => emit('profile-click', event)"
    @product-switch-click="(event: CustomEvent) => emit('product-switch-click', event)"
    @logo-click="(event: CustomEvent) => emit('logo-click', event)"
    @menu-item-click="(event: CustomEvent) => emit('menu-item-click', event)"
    @search-button-click="(event: CustomEvent) => emit('search-button-click', event)"
    @search-field-toggle="(event: CustomEvent) => emit('search-field-toggle', event)"
    @search-field-clear="(event: CustomEvent) => emit('search-field-clear', event)"
    @content-item-visibility-change="(event: CustomEvent) => emit('content-item-visibility-change', event)"
  >
    <template v-if="$slots.assistant">
      <div slot="assistant" style="display: contents;">
        <slot name="assistant" />
      </div>
    </template>
    <template v-if="$slots.branding">
      <div slot="branding" style="display: contents;">
        <slot name="branding" />
      </div>
    </template>
    <template v-if="$slots.profile">
      <div slot="profile" style="display: contents;">
        <slot name="profile" />
      </div>
    </template>
    <template v-if="$slots.logo">
      <div slot="logo" style="display: contents;">
        <slot name="logo" />
      </div>
    </template>
    <template v-if="$slots.menuItems">
      <div slot="menuItems" style="display: contents;">
        <slot name="menuItems" />
      </div>
    </template>
    <template v-if="$slots.searchField">
      <div slot="searchField" style="display: contents;">
        <slot name="searchField" />
      </div>
    </template>
    <template v-if="$slots.startButton">
      <div slot="startButton" style="display: contents;">
        <slot name="startButton" />
      </div>
    </template>
    <template v-if="$slots.content">
      <div slot="content" style="display: contents;">
        <slot name="content" />
      </div>
    </template>
    <slot />
  </ui5-shellbar>
</template>
