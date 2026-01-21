<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Dialog.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5DialogProps {
  headerText?: string | undefined;
  stretch?: boolean;
  draggable?: boolean;
  resizable?: boolean;
  state?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  initialFocus?: string | undefined;
  preventFocusRestore?: boolean;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleRole?: "None" | "Dialog" | "AlertDialog";
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;
  preventInitialFocus?: boolean;
  open?: any;
  modelValue?: boolean;
  'onBefore-open'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onBefore-close'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5DialogProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'before-open': [event: CustomEvent];
  'open': [event: CustomEvent];
  'before-close': [event: CustomEvent];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const headerTextVal = props.headerText;
  const stretchVal = props.stretch;
  const draggableVal = props.draggable;
  const resizableVal = props.resizable;
  const stateVal = props.state;
  const initialFocusVal = props.initialFocus;
  const preventFocusRestoreVal = props.preventFocusRestore;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleRoleVal = props.accessibleRole;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;
  const preventInitialFocusVal = props.preventInitialFocus;
  const modelVal = props.modelValue;
  const openProp = props.open;
  const openValue = openProp !== undefined ? openProp : modelVal;

  if (elementRef.value) {
    if (headerTextVal !== undefined) {
      (elementRef.value as any)['headerText'] = headerTextVal;
    }
    if (stretchVal !== undefined) {
      (elementRef.value as any)['stretch'] = stretchVal;
    }
    if (draggableVal !== undefined) {
      (elementRef.value as any)['draggable'] = draggableVal;
    }
    if (resizableVal !== undefined) {
      (elementRef.value as any)['resizable'] = resizableVal;
    }
    if (stateVal !== undefined) {
      (elementRef.value as any)['state'] = stateVal;
    }
    if (initialFocusVal !== undefined) {
      (elementRef.value as any)['initialFocus'] = initialFocusVal;
    }
    if (preventFocusRestoreVal !== undefined) {
      (elementRef.value as any)['preventFocusRestore'] = preventFocusRestoreVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (accessibleRoleVal !== undefined) {
      (elementRef.value as any)['accessibleRole'] = accessibleRoleVal;
    }
    if (accessibleDescriptionVal !== undefined) {
      (elementRef.value as any)['accessibleDescription'] = accessibleDescriptionVal;
    }
    if (accessibleDescriptionRefVal !== undefined) {
      (elementRef.value as any)['accessibleDescriptionRef'] = accessibleDescriptionRefVal;
    }
    if (preventInitialFocusVal !== undefined) {
      (elementRef.value as any)['preventInitialFocus'] = preventInitialFocusVal;
    }
    if (openValue !== undefined) {
      (elementRef.value as any)['open'] = openValue;
    }
  }
});
</script>

<template>
  <ui5-dialog
    ref="elementRef"
    v-on="$attrs"
    @before-open="(event: CustomEvent) => emit('before-open', event)"
    @open="(event: CustomEvent) => emit('open', event)"
    @before-close="(event: CustomEvent) => emit('before-close', event)"
    @close="(event: CustomEvent) => {
      emit('close', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['open']);
      }
    }"
  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <template v-if="$slots.footer">
      <div slot="footer" style="display: contents;">
        <slot name="footer" />
      </div>
    </template>
    <slot />
  </ui5-dialog>
</template>
