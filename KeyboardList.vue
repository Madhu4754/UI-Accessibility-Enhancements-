<script setup lang="ts">
import { ref, onMounted } from 'vue'

type Item = { id: number; label: string }
const items = ref<Item[]>([
  { id: 1, label: 'Home' },
  { id: 2, label: 'Orders' },
  { id: 3, label: 'Products' },
  { id: 4, label: 'Reports' },
  { id: 5, label: 'Settings' },
])

const active = ref(0)
const buttons = ref<HTMLButtonElement[]>([] as unknown as HTMLButtonElement[])

function onKeydown(e: KeyboardEvent) {
  const max = items.value.length - 1
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    active.value = Math.min(max, active.value + 1)
    buttons.value[active.value]?.focus()
    e.preventDefault()
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    active.value = Math.max(0, active.value - 1)
    buttons.value[active.value]?.focus()
    e.preventDefault()
  } else if (e.key === 'Home') {
    active.value = 0
    buttons.value[0]?.focus()
    e.preventDefault()
  } else if (e.key === 'End') {
    active.value = max
    buttons.value[max]?.focus()
    e.preventDefault()
  }
}

onMounted(() => {
  buttons.value[0]?.focus()
})
</script>

<template>
  <div
    role="tablist"
    aria-label="Sections"
    class="tablist"
    @keydown="onKeydown"
  >
    <button
      v-for="(item, i) in items"
      :key="item.id"
      role="tab"
      :aria-selected="active === i"
      :tabindex="active === i ? 0 : -1"
      ref="buttons"
      class="tab"
    >
      {{ item.label }}
    </button>
  </div>
  <div role="tabpanel" class="panel">
    <p>Selected: <strong>{{ items[active]?.label }}</strong></p>
    <p>Use arrow keys, Home/End to navigate the tabs above.</p>
  </div>
</template>

<style scoped>
.tablist { display: flex; gap: .5rem; flex-wrap: wrap; }
.tab {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text);
  border-radius: 999px;
  padding: .4rem .8rem;
  cursor: pointer;
  font-weight: 700;
}
.tab[aria-selected="true"] {
  background: var(--brand);
  color: var(--brand-contrast);
}
</style>
