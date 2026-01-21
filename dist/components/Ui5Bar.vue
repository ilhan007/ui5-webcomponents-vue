<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Bar.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5BarProps {
  design?: "Header" | "Subheader" | "Footer" | "FloatingFooter";
  accessibleRole?: "Toolbar" | "None";
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;


}

const props = defineProps<Ui5BarProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const designVal = props.design;
  const accessibleRoleVal = props.accessibleRole;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;

  if (elementRef.value) {
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (accessibleRoleVal !== undefined) {
      (elementRef.value as any)['accessibleRole'] = accessibleRoleVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
  }
});
</script>

<template>
  <ui5-bar
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.startContent">
      <div slot="startContent" style="display: contents;">
        <slot name="startContent" />
      </div>
    </template>
    <template v-if="$slots.endContent">
      <div slot="endContent" style="display: contents;">
        <slot name="endContent" />
      </div>
    </template>
    <slot />
  </ui5-bar>
</template>
