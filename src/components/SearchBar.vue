
<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])

const searchQuery = ref('')

function handleSearch() {
  emit('search', searchQuery.value.trim())
}
</script>

<template>
  <div class="search-bar">
    <span class="search-icon">⌕</span>

    <input
      v-model="searchQuery"
      type="search"
      placeholder="Cari berdasarkan Task ID..."
      @input="handleSearch"
    />

    <button
      v-if="searchQuery"
      type="button"
      class="clear-button"
      @click="searchQuery = ''; handleSearch()"
      aria-label="Hapus pencarian"
    >
      ×
    </button>
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  max-width: 380px;
  padding: 0 14px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 11px;
}

.search-icon {
  color: var(--color-muted);
  font-size: 23px;
}

.search-bar input {
  flex: 1;
  min-width: 0;
  padding: 12px 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--color-text);
  font: inherit;
  font-size: 13px;
}

.search-bar input::placeholder {
  color: var(--color-muted);
}

.clear-button {
  border: none;
  background: transparent;
  color: var(--color-muted);
  font-size: 20px;
  cursor: pointer;
}
</style>
