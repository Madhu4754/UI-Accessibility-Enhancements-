<script setup lang="ts">
import { reactive, ref } from 'vue'

type FormState = { email: string; password: string; optIn: boolean }
const form = reactive<FormState>({ email: '', password: '', optIn: false })
const errors = ref<{ email?: string; password?: string }>({})
const submitted = ref(false)

function validate(): boolean {
  errors.value = {}
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.value.email = 'Enter a valid email address.'
  if (form.password.length < 8) errors.value.password = 'Password must be at least 8 characters.'
  return Object.keys(errors.value).length === 0
}

function onSubmit(e: Event) {
  e.preventDefault()
  submitted.value = true
  if (validate()) {
    alert('Form submitted')
  }
}
</script>

<template>
  <form novalidate @submit="onSubmit" aria-describedby="form-help">
    <p id="form-help" class="muted">All fields are required. Errors are announced inline.</p>

    <div class="field">
      <label for="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        v-model="form.email"
        :aria-invalid="!!errors.email"
        :aria-describedby="errors.email ? 'email-error' : undefined"
      />
      <p v-if="errors.email" id="email-error" class="error" role="alert">{{ errors.email }}</p>
    </div>

    <div class="field">
      <label for="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        v-model="form.password"
        :aria-invalid="!!errors.password"
        :aria-describedby="errors.password ? 'password-error' : undefined"
      />
      <p v-if="errors.password" id="password-error" class="error" role="alert">{{ errors.password }}</p>
    </div>

    <div class="field checkbox">
      <input id="optIn" type="checkbox" v-model="form.optIn" />
      <label for="optIn">Email me product updates</label>
    </div>

    <button class="btn" type="submit">Submit</button>
    <p v-if="submitted && !Object.keys(errors).length" class="success" role="status">Thanks! Your form is valid.</p>
  </form>
</template>

<style scoped>
.field { margin: .8rem 0; display: grid; gap: .4rem; }
label { font-weight: 700; }
input[type="email"], input[type="password"] {
  background: var(--bg);
  color: var(--text);
  border: 1px solid var(--border);
  padding: .6rem .75rem;
  border-radius: .6rem;
}
.checkbox { display: flex; gap: .5rem; align-items: center; }
.error { color: #ef4444; }
.success { color: #10b981; }
.muted { color: var(--muted); font-size: .95rem; }
</style>
