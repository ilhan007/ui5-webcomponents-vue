<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserMenuAccount.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserMenuAccountProps {
  avatarSrc?: string | undefined;
  avatarInitials?: string | undefined;
  titleText?: string;
  subtitleText?: string;
  description?: string;
  additionalInfo?: string;
  selected?: boolean;
  loading?: boolean;


}

const props = defineProps<Ui5UserMenuAccountProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const avatarSrcVal = props.avatarSrc;
  const avatarInitialsVal = props.avatarInitials;
  const titleTextVal = props.titleText;
  const subtitleTextVal = props.subtitleText;
  const descriptionVal = props.description;
  const additionalInfoVal = props.additionalInfo;
  const selectedVal = props.selected;
  const loadingVal = props.loading;

  if (elementRef.value) {
    if (avatarSrcVal !== undefined) {
      (elementRef.value as any)['avatarSrc'] = avatarSrcVal;
    }
    if (avatarInitialsVal !== undefined) {
      (elementRef.value as any)['avatarInitials'] = avatarInitialsVal;
    }
    if (titleTextVal !== undefined) {
      (elementRef.value as any)['titleText'] = titleTextVal;
    }
    if (subtitleTextVal !== undefined) {
      (elementRef.value as any)['subtitleText'] = subtitleTextVal;
    }
    if (descriptionVal !== undefined) {
      (elementRef.value as any)['description'] = descriptionVal;
    }
    if (additionalInfoVal !== undefined) {
      (elementRef.value as any)['additionalInfo'] = additionalInfoVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (loadingVal !== undefined) {
      (elementRef.value as any)['loading'] = loadingVal;
    }
  }
});
</script>

<template>
  <ui5-user-menu-account
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-user-menu-account>
</template>
