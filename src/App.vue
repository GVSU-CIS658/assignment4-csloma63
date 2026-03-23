<template>
  <h1>Grounds for Graduation</h1>

  <div>
    <Beverage :isIced="beverageStore.currentTemp === 'Cold'" />

    <ul class="option-row">
      <li v-for="temp in beverageStore.temps" :key="temp" class="align-item">
        <label class="temp-choice">
          <input
            type="radio"
            name="temperature"
            :id="`r${temp}`"
            :value="temp"
            v-model="beverageStore.currentTemp"/>
          <span
            class="material-symbols-outlined temp-icon"
            :class="temp === 'Hot' ? 'temp-hot' : 'temp-cold'">
            {{ temp === 'Hot' ? 'heat' : 'ac_unit' }}
          </span>
          <span class="temp-label">{{ temp }}</span>
        </label>
      </li>
    </ul>

    <ul class="option-row">
      <li v-for="base in beverageStore.bases" :key="base.id" class="align-item">
        <label>
          <input
            type="radio"
            name="bases"
            :id="`b-${base.id}`"
            :value="base"
            v-model="beverageStore.currentBase"/>
          {{ base.name }}
        </label>
      </li>
    </ul>

    <ul class="option-row">
      <li v-for="syrup in beverageStore.syrups" :key="syrup.id" class="align-item">
        <label>
          <input
            type="radio"
            name="syrups"
            :id="`s-${syrup.id}`"
            :value="syrup"
            v-model="beverageStore.currentSyrup"/>
          {{ syrup.name }}
        </label>
      </li>
    </ul>

    <ul class="option-row">
      <li v-for="creamer in beverageStore.creamers" :key="creamer.id" class="align-item">
        <label>
          <input
            type="radio"
            name="creamers"
            :id="`c-${creamer.id}`"
            :value="creamer"
            v-model="beverageStore.currentCreamer"/>
          {{ creamer.name }}
        </label>
      </li>
    </ul>
  </div>

  <div class="beverage-actions">
    <label for="beverage-name">Name</label>
    <div class="name-input-group">
      <input
        id="beverage-name"
        type="text"
        v-model="beverageStore.beverageName"
        :class="{ 'name-error': showDuplicateWarning }"
        @input="showDuplicateWarning = false"/>
    </div>
    <button
      type="button"
      @click="handleMakeBeverage()">
      🍵 Make Beverage
    </button>
  </div>

  <div>
    <p v-if="showDuplicateWarning" class="name-warning">
      Copycat, let's be original!
    </p>
  </div>

  <div id="beverage-container">
    <button
      v-for="beverage in beverageStore.beverages"
      :key="beverage.id"
      type="button"
      @click="beverageStore.showBeverage(beverage)">
      {{ beverage.name }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import Beverage from "./components/Beverage.vue";
import { useBeverageStore } from "./stores/beverageStore";

const beverageStore = useBeverageStore();
const showDuplicateWarning = ref(false);

const nameAlreadyUsed = computed(() => {
  const trimmedName = beverageStore.beverageName.trim().toLowerCase();

  if (!trimmedName) {
    return false;
  }

  return beverageStore.beverages.some(
    (beverage) => beverage.name.toLowerCase() === trimmedName
  );
});

function handleMakeBeverage() {
  if (nameAlreadyUsed.value) {
    showDuplicateWarning.value = true;
    return;
  }

  showDuplicateWarning.value = false;
  beverageStore.makeBeverage();
}
</script>

<style lang="scss">
body,
html {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  font-family: "Lato", sans-serif;
  background-color: #6e4228;
  background: linear-gradient(to bottom, #6e4228 0%, #956f5a 100%);
}

h1 {
  font-family: "Patrick Hand", cursive;
  font-size: 2.5rem;
  text-align: center;
  color: #f3e2c7;
  margin-bottom: 10rem;
}

input[type="radio"] {
  accent-color: #4b2e1f;
}

// tempurate icons, testing for project
.temp-choice {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  cursor: pointer;

  // hides radio button for icon
  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;

    &:checked + .temp-hot {
      color: red;
    }

    &:checked + .temp-cold {
      color: blue;
    }
  }
}

.temp-icon {
  font-size: 1.5rem;
  line-height: 1;
  color: #444;
  transition: color 0.2s ease;
}

ul {
  list-style: none;
}

/*looks sloppy without*/
.align-item {
  width: 130px;
}

.align-item label {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.option-row {
  display: flex;
  flex-wrap: wrap;
  padding: 0;
}
/*====================*/

.option-row,
.option-row label,
.option-row li,
.beverage-actions label,
.beverage-actions input,
.beverage-actions button,
#beverage-container button {
  font-family: "Patrick Hand", cursive;
}

.option-row label {
  border-radius: 8px;
  padding: 0.25rem 0.5rem;
  transition: background-color 0.2s ease, transform 0.2s ease;
  cursor: pointer;

  &:hover {
    background-color: rgba(243, 226, 199, 0.35);
    transform: translateY(-1px);
  }
}

.beverage-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 0;
}

#beverage-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.75rem;
  max-width: 600px;
  margin: 0 auto;
}

.beverage-actions input {
  font-family: "Patrick Hand", cursive;
  background-color: #f3e2c7;
  color: #4b2e1f;
  border: 2px solid #8b5e3c;
  border-radius: 8px;
  padding: 0.45rem 0.75rem;
}

.beverage-actions button,
#beverage-container button {
  background-color: #f3e2c7;
  color: #4b2e1f;
  border: 2px solid #8b5e3c;
  border-radius: 8px;
  padding: 0.45rem 0.9rem;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.beverage-actions button:hover,
#beverage-container button:hover {
  background-color: #e8d2ae;
  transform: translateY(-1px);
}

// warning label
.name-warning {
  color: #ffdddd;
  font-family: "Patrick Hand", cursive;
  margin: -1rem 0 0 4rem;
}
</style>
