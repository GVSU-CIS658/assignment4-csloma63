<template>
  <Mug>
    <Cold v-if="isIced" />
    <Hot v-else />
    <Contents>
      <template v-slot:top>
        <Creamer v-if="!noCreamer" />
      </template>
      <template v-slot:mid>
        <Syrup v-if="!noSyrup" />
      </template>
      <template v-slot:bottom>
        <Base />
      </template>
    </Contents>
  </Mug>
</template>

<script setup lang="ts">
import Hot      from "./Hot.vue";
import Mug      from "./Mug.vue";
import Base     from "./Base.vue";
import Cold     from "./Cold.vue";
import Syrup    from "./Syrup.vue";
import Creamer  from "./Creamer.vue";
import Contents from "./Contents.vue";

import { computed } from "vue";
import { useBeverageStore } from "../stores/beverageStore";

type Props = {
  isIced: boolean;
};
defineProps<Props>();

const beverageStore = useBeverageStore();
const noCreamer = computed(() => beverageStore.currentCreamer.name === "No Cream");
const noSyrup = computed(() => beverageStore.currentSyrup.name === "No Syrup");

</script>
