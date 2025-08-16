<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { trapFocus } from '../utils/focusTrap'

const emit = defineEmits<{ (e: 'close'): void }>()

const dialog = ref<HTMLElement | null>(null)
let restore: (() => void) | null = null
let lastFocused: HTMLElement | null = null

function close() { emit('close') }

onMounted(() => {
  lastFocused = document.activeElement as HTMLElement
  if (dialog.value) {
    restore = trapFocus(dialog.value, close)
  }
})

onBeforeUnmount(() => {
  restore && restore()
  lastFocused?.focus()
})
</script>

<template>
  <div class="overlay" role="presentation" @click.self="close">
    <section
      class="modal"
      ref="dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <header class="header">
        <h3 id="modal-title"><slot name="title" /></h3>
        <button class="btn secondary" aria-label="Close dialog" @click="close">✕</button>
      </header>
      <div class="content">
        <slot />
      </div>
      <footer class="footer">
        <button class="btn" @click="close">Close</button>
      </footer>
    </section>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,.5);
  display: grid; place-items: center; padding: 1rem;
}
.modal {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 16px;
  width: min(640px, 96%);
  color: var(--text);
  box-shadow: 0 10px 30px rgba(0,0,0,.3);
}
.header, .footer { padding: .8rem 1rem; border-bottom: 1px solid var(--border); }
.footer { border-top: 1px solid var(--border); border-bottom: 0; }
.content { padding: 1rem; }
.header { display: flex; justify-content: space-between; align-items: center; gap: .5rem; }
</style>
