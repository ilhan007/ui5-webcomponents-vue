<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Panel.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5PanelProps {
  headerText?: string | undefined;
  fixed?: boolean;
  collapsed?: boolean;
  noAnimation?: boolean;
  accessibleRole?: "Complementary" | "Form" | "Region";
  headerLevel?: "H1" | "H2" | "H3" | "H4" | "H5" | "H6";
  accessibleName?: string | undefined;
  stickyHeader?: boolean;

  'onToggle'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5PanelProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'toggle': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const headerTextVal = props.headerText;
  const fixedVal = props.fixed;
  const collapsedVal = props.collapsed;
  const noAnimationVal = props.noAnimation;
  const accessibleRoleVal = props.accessibleRole;
  const headerLevelVal = props.headerLevel;
  const accessibleNameVal = props.accessibleName;
  const stickyHeaderVal = props.stickyHeader;

  if (elementRef.value) {
    if (headerTextVal !== undefined) {
      (elementRef.value as any)['headerText'] = headerTextVal;
    }
    if (fixedVal !== undefined) {
      (elementRef.value as any)['fixed'] = fixedVal;
    }
    if (collapsedVal !== undefined) {
      (elementRef.value as any)['collapsed'] = collapsedVal;
    }
    if (noAnimationVal !== undefined) {
      (elementRef.value as any)['noAnimation'] = noAnimationVal;
    }
    if (accessibleRoleVal !== undefined) {
      (elementRef.value as any)['accessibleRole'] = accessibleRoleVal;
    }
    if (headerLevelVal !== undefined) {
      (elementRef.value as any)['headerLevel'] = headerLevelVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (stickyHeaderVal !== undefined) {
      (elementRef.value as any)['stickyHeader'] = stickyHeaderVal;
    }
  }
});
</script>

<template>
  <ui5-panel
    ref="elementRef"
    v-on="$attrs"
    @toggle="(event: CustomEvent) => emit('toggle', event)"
  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <slot />
  </ui5-panel>
</template>
