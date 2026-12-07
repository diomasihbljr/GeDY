
<script setup>
import { ref, onMounted } from 'vue'

const THEME_KEY = 'taskly-theme'
const COMPLETED_KEY = 'taskly-show-completed'

const theme = ref('light')
const showCompletedTasks = ref(true)

function applyTheme(value) {
  theme.value = value

  document.documentElement.classList.toggle(
    'dark',
    value === 'dark'
  )

  localStorage.setItem(THEME_KEY, value)
}

function changeTheme(value) {
  applyTheme(value)
  notifySettingsChanged()
}

function savePreferences() {
  localStorage.setItem(
    COMPLETED_KEY,
    String(showCompletedTasks.value)
  )

  notifySettingsChanged()
}

function notifySettingsChanged() {
  window.dispatchEvent(
    new CustomEvent('taskly-settings-changed')
  )
}

onMounted(() => {
  const savedTheme = localStorage.getItem(THEME_KEY)
  const savedCompleted = localStorage.getItem(COMPLETED_KEY)

  applyTheme(savedTheme === 'dark' ? 'dark' : 'light')

  if (savedCompleted !== null) {
    showCompletedTasks.value = savedCompleted === 'true'
  }
})
</script>

<template>
  <section class="settings-page">
    <header class="page-header">
      <span class="eyebrow">WORKSPACE / PREFERENCES</span>
      <h1>Settings</h1>
      <p>Sesuaikan pengalaman menggunakan Taskly.</p>
    </header>

    <div class="settings-content">

      <!-- Appearance -->
      <section class="settings-card">
        <div class="section-heading">
          <div class="section-icon">
            <span>◐</span>
          </div>

          <div>
            <h2>Appearance</h2>
            <p>Atur tampilan visual aplikasi.</p>
          </div>
        </div>

        <div class="setting-item">
          <div class="setting-description">
            <strong>Application Theme</strong>
            <span>Pilih tema yang nyaman digunakan.</span>
          </div>

          <div class="theme-options">
            <button
              type="button"
              :class="{ active: theme === 'light' }"
              @click="changeTheme('light')"
            >
              ☀ Light
            </button>

            <button
              type="button"
              :class="{ active: theme === 'dark' }"
              @click="changeTheme('dark')"
            >
              ☾ Dark
            </button>
          </div>
        </div>
      </section>

      <!-- Preferences -->
      <section class="settings-card">
        <div class="section-heading">
          <div class="section-icon">
            <span>☷</span>
          </div>

          <div>
            <h2>Preferences</h2>
            <p>Atur perilaku daftar tugas.</p>
          </div>
        </div>

        <div class="setting-item">
          <div class="setting-description">
            <strong>Show Completed Tasks</strong>
            <span>
              Tampilkan tugas yang sudah diselesaikan di Dashboard.
            </span>
          </div>

          <label class="switch">
            <input
              v-model="showCompletedTasks"
              type="checkbox"
              @change="savePreferences"
            />

            <span class="slider"></span>
          </label>
        </div>
      </section>

      <!-- About -->
      <section class="settings-card">
        <div class="section-heading">
          <div class="section-icon">
            <span>ⓘ</span>
          </div>

          <div>
            <h2>About Taskly</h2>
            <p>Informasi mengenai aplikasi.</p>
          </div>
        </div>

        <div class="about-list">
          <div class="about-item">
            <span>Application Name</span>
            <strong>Taskly</strong>
          </div>

          <div class="about-item">
            <span>Version</span>
            <strong>1.0.0</strong>
          </div>

          <div class="about-item">
            <span>Framework</span>
            <strong>Vue.js</strong>
          </div>

          <div class="about-item">
            <span>Data Storage</span>
            <strong>IndexedDB & LocalStorage</strong>
          </div>
        </div>
      </section>

    </div>
  </section>
</template>

<style scoped>
.settings-page {
  max-width: 950px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 32px;
}

.eyebrow {
  color: var(--color-muted);
  font-size: 11px;
  letter-spacing: 1.5px;
}

.page-header h1 {
  margin: 10px 0 6px;
  color: var(--color-text);
  font-size: 32px;
}

.page-header p {
  margin: 0;
  color: var(--color-muted);
  font-size: 13px;
}

.settings-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.settings-card {
  padding: 25px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 23px;
}

.section-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 12px;
  background: var(--color-background);
  color: var(--color-primary);
  font-size: 21px;
}

.section-heading h2 {
  margin: 0 0 5px;
  color: var(--color-text);
  font-size: 16px;
}

.section-heading p {
  margin: 0;
  color: var(--color-muted);
  font-size: 12px;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 19px;
  border-top: 1px solid var(--color-border);
}

.setting-description {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.setting-description strong {
  color: var(--color-text);
  font-size: 13px;
}

.setting-description span {
  color: var(--color-muted);
  font-size: 12px;
  line-height: 1.5;
}

.theme-options {
  display: flex;
  gap: 7px;
  padding: 4px;
  border-radius: 10px;
  background: var(--color-background);
}

.theme-options button {
  padding: 9px 12px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--color-muted);
  font-size: 12px;
  cursor: pointer;
}

.theme-options button.active {
  background: var(--color-surface);
  color: var(--color-primary);
  box-shadow: var(--shadow-soft);
}

/* Toggle switch */
.switch {
  position: relative;
  width: 45px;
  height: 25px;
  flex-shrink: 0;
}

.switch input {
  width: 0;
  height: 0;
  opacity: 0;
}

.slider {
  position: absolute;
  inset: 0;
  border-radius: 30px;
  background: var(--color-border);
  cursor: pointer;
  transition: 0.2s;
}

.slider::before {
  position: absolute;
  content: '';
  width: 19px;
  height: 19px;
  left: 3px;
  top: 3px;
  border-radius: 50%;
  background: white;
  transition: 0.2s;
}

.switch input:checked + .slider {
  background: var(--color-primary);
}

.switch input:checked + .slider::before {
  transform: translateX(20px);
}

.switch input:focus-visible + .slider {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}

.about-list {
  border-top: 1px solid var(--color-border);
}

.about-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid var(--color-border);
}

.about-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.about-item span {
  color: var(--color-muted);
  font-size: 12px;
}

.about-item strong {
  color: var(--color-text);
  font-size: 12px;
  text-align: right;
}

@media (max-width: 600px) {
  .settings-card {
    padding: 19px;
  }

  .setting-item {
    align-items: flex-start;
    flex-direction: column;
  }

  .about-item {
    align-items: flex-start;
  }
}
</style>
