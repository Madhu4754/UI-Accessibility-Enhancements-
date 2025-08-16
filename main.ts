import { createApp } from 'vue'
import App from './App.vue'
import './assets/styles.css'

// Respect saved theme or user preference
const saved = localStorage.getItem('theme') as 'light' | 'dark' | null
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
document.documentElement.dataset.theme = saved ?? (prefersDark ? 'dark' : 'light')

createApp(App).mount('#app')
