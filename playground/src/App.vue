<script setup lang="ts">
import { Ui5Button, Ui5Avatar, Ui5Dialog, Ui5Input, Ui5Title, Ui5Bar } from '../../dist/index.js';
import '@ui5/webcomponents-icons/dist/home.js';
import '@ui5/webcomponents-icons/dist/menu.js';
import { ref } from 'vue';
const inputValue = ref('');
const isOpen = ref(false);

const onInputChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  debugger;
  inputValue.value = target.value;
};


  </script>
  
  <template>
    <div>
      <div style="padding: 20px;">

        <Ui5Bar>
          <template #startContent>
            <Ui5Button icon="home"></Ui5Button>
          </template>
          <Ui5Title>My Application</Ui5Title>
          <template #endContent>
            <Ui5Avatar initials="KM" interactive></Ui5Avatar>
          </template>
        </Ui5Bar>

        <Ui5Input placeholder="Enter text here" :value="inputValue" @input="onInputChange"></Ui5Input>
        <Ui5Input placeholder="Enter text here" v-model="inputValue"></Ui5Input>
        <Ui5Button @click="isOpen = true">Open Dialog</Ui5Button>

        <Ui5Dialog :open="isOpen" @close="isOpen = false">
          <span>This is a dialog content.</span>
          <template #header>
            <span>Dialog Header</span>
          </template>
          <template #footer>
            <Ui5Button design="Emphasized" @click="isOpen = false">Close</Ui5Button>
          </template>
        </Ui5Dialog>

      </div>
    </div>

    <pre>Model { inputValue: {{ inputValue }}: isOpen: {{ isOpen }} }</pre>
  </template>
