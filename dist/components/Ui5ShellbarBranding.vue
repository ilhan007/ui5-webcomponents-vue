<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/ShellBarBranding.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ShellbarBrandingProps {
  href?: string | undefined;
  target?: string | undefined;
  accessibleName?: string | undefined;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ShellbarBrandingProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const hrefVal = props.href;
  const targetVal = props.target;
  const accessibleNameVal = props.accessibleName;

  if (elementRef.value) {
    if (hrefVal !== undefined) {
      (elementRef.value as any)['href'] = hrefVal;
    }
    if (targetVal !== undefined) {
      (elementRef.value as any)['target'] = targetVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
  }
});
</script>

<template>
  <ui5-shellbar-branding
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <template v-if="$slots.logo">
      <div slot="logo" style="display: contents;">
        <slot name="logo" />
      </div>
    </template>
    <slot />
  </ui5-shellbar-branding>
</template>
