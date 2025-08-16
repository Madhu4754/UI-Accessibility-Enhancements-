<script setup lang="ts">
import TopNav from './components/TopNav.vue'
import AccessibleForm from './components/AccessibleForm.vue'
import AccessibleModal from './components/AccessibleModal.vue'
import KeyboardList from './components/KeyboardList.vue'
import LiveRegion from './components/LiveRegion.vue'

import { ref } from 'vue'

const isModalOpen = ref(false)
const announce = ref('')

function openModal() {
  isModalOpen.value = true
  announce.value = 'Modal opened'
}

function closeModal() {
  isModalOpen.value = false
  announce.value = 'Modal closed'
}
</script>

<template>
  <TopNav @open-modal="openModal" />

  <main id="main" tabindex="-1" class="container" aria-label="Main content">
    <h1>UI Accessibility Enhancements (Vue 3)</h1>
    <p>
      This demo showcases a set of <strong>WCAG-aligned</strong> accessibility improvements:
      proper semantics, keyboard interactions, focus management, color contrast, reduced motion,
      and live announcements.
    </p>

    <section aria-labelledby="forms-title" class="panel">
      <h2 id="forms-title">Accessible Form</h2>
      <AccessibleForm />
    </section>

    <section aria-labelledby="list-title" class="panel">
      <h2 id="list-title">Keyboard Navigable List (Roving Tabindex)</h2>
      <KeyboardList />
    </section>

    <section aria-labelledby="modal-title" class="panel">
      <h2 id="modal-title">Accessible Modal</h2>
      <p>Open a focus-trapped modal and navigate with keyboard.</p>
      <button class="btn" @click="openModal">Open Modal</button>
    </section>

    <LiveRegion :message="announce" />
  </main>

  <AccessibleModal v-if="isModalOpen" @close="closeModal">
    <template #title>Example Modal</template>
    <template #default>
      <p>This modal traps focus, returns focus on close, and supports Escape key.</p>
      <p>
        It also announces <code>opened/closed</code> states to assistive technologies
        via a polite <em>aria-live</em> region.
      </p>
    </template>
  </AccessibleModal>

  <footer class="footer" role="contentinfo">
    <div class="container">
      <p>© {{ new Date().getFullYear() }} · Vue A11y Enhancements</p>
    </div>
  </footer>
</template>
