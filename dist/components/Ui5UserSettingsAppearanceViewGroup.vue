<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserSettingsAppearanceViewGroup.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserSettingsAppearanceViewGroupProps {



}

const props = defineProps<Ui5UserSettingsAppearanceViewGroupProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {


  if (elementRef.value) {

  }
});
</script>

<template>
  <ui5-user-settings-appearance-view-group
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-user-settings-appearance-view-group>
</template>
