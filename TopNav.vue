<script setup lang="ts">
import { ref, onMounted } from 'vue'

const theme = ref<'light' | 'dark'>('dark')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
  localStorage.setItem('theme', theme.value)
}

onMounted(() => {
  const saved = (localStorage.getItem('theme') as 'light'|'dark'|null)
  if (saved) theme.value = saved
})
</script>

<template>
  <header class="nav" role="banner">
    <div class="container nav-inner">
      <a class="brand" href="#" aria-label="Home">A11y-Vue</a>
      <nav aria-label="Primary" class="links">
        <a href="#forms-title">Form</a>
        <a href="#list-title">List</a>
        <a href="#modal-title">Modal</a>
      </nav>
      <div class="actions">
        <button class="btn secondary" @click="$emit('open-modal')" aria-haspopup="dialog">Open Modal</button>
        <button class="btn secondary" @click="toggleTheme" aria-label="Toggle theme">🌓</button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: sticky; top: 0; z-index: 10;
  border-bottom: 1px solid var(--border);
  background: rgba(0,0,0,.25);
  backdrop-filter: blur(6px);
}
.nav-inner { display: flex; align-items: center; justify-content: space-between; padding: .75rem 0; }
.brand { text-decoration: none; color: var(--text); font-weight: 800; letter-spacing: .3px; }
.links { display: flex; gap: 1rem; }
.links a { color: var(--muted); text-decoration: none; font-weight: 600; }
.links a:hover { color: var(--text); }
.actions { display: flex; gap: .5rem; }
</style>
