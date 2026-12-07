
<script setup>
import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
} from 'vue'

import TaskCard from '../components/TaskCard.vue'
import TaskForm from '../components/TaskForm.vue'
import SearchBar from '../components/SearchBar.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

import { useTasks } from '../composables/useTasks.js'

const {
  tasks,
  isLoading,
  error,
  loadTasks,
  createTask,
  editTask,
  removeTask,
  toggleTask,
} = useTasks()

const showForm = ref(false)
const editingTask = ref(null)
const searchQuery = ref('')
const actionError = ref('')
const showDeleteDialog = ref(false)
const selectedTaskId = ref(null)
const isSaving = ref(false)

const showCompletedTasks = ref(
  localStorage.getItem('taskly-show-completed') !== 'false'
)

onMounted(() => {
  window.addEventListener(
    'taskly-settings-changed',
    syncSettings
  )
})

onBeforeUnmount(() => {
  window.removeEventListener(
    'taskly-settings-changed',
    syncSettings
  )
})

// Menghitung jumlah tugas selesai
const completedCount = computed(() => {
  return tasks.value.filter((task) => task.completed).length
})

// Menghitung jumlah tugas belum selesai
const pendingCount = computed(() => {
  return tasks.value.length - completedCount.value
})

// Menyaring tugas berdasarkan ID
const filteredTasks = computed(() => {
  return tasks.value.filter((task) => {
    const matchesSearch = task.id
      .toLowerCase()
      .includes(searchQuery.value.toLowerCase())

    const matchesVisibility =
      showCompletedTasks.value || !task.completed

    return matchesSearch && matchesVisibility
  })
})

function syncSettings() {
  showCompletedTasks.value =
    localStorage.getItem('taskly-show-completed') !== 'false'
}

// Mengambil data saat Dashboard dibuka
onMounted(() => {
  loadTasks()
})

// Membuka form tambah tugas
function openAddForm() {
  editingTask.value = null
  actionError.value = ''
  showForm.value = true
}

// Membuka form edit tugas
function openEditForm(task) {
  editingTask.value = { ...task }
  actionError.value = ''
  showForm.value = true
}

// Menyimpan tugas baru atau hasil edit
async function handleSubmit(taskData) {
  // Mencegah penyimpanan berulang
  if (isSaving.value) return

  try {
    isSaving.value = true
    actionError.value = ''

    if (editingTask.value) {
      await editTask({
        ...editingTask.value,
        ...taskData,
      })
    } else {
      await createTask(taskData)
    }

    // Tutup form jika penyimpanan berhasil
    showForm.value = false
    editingTask.value = null

  } catch (err) {
    actionError.value = 'Gagal menyimpan tugas. Silakan coba lagi.'
    console.error(err)

  } finally {
    // Selalu kembalikan status penyimpanan
    isSaving.value = false
  }
}

// Menghapus tugas
function handleDelete(taskId) {
  selectedTaskId.value = taskId
  showDeleteDialog.value = true
}

async function confirmDelete() {
  try {
    actionError.value = ''
    await removeTask(selectedTaskId.value)

    showDeleteDialog.value = false
    selectedTaskId.value = null
  } catch (err) {
    actionError.value = 'Gagal menghapus tugas.'
    console.error(err)
  }
}

function cancelDelete() {
  showDeleteDialog.value = false
  selectedTaskId.value = null
}
</script>

<template>
  <section class="dashboard">
    <header class="dashboard-header">
      <div>
        <span class="eyebrow">WORKSPACE / OVERVIEW</span>
        <h1>My Tasks</h1>
        <p>Atur pekerjaanmu, satu langkah dalam satu waktu.</p>
      </div>

      <button class="add-button" @click="openAddForm">
        + Tambah Tugas
      </button>
    </header>

    <div class="summary-grid">
      <article class="summary-card">
        <span>Total Tugas</span>
        <strong>{{ tasks.length }}</strong>
      </article>

      <article class="summary-card">
        <span>Belum Selesai</span>
        <strong>{{ pendingCount }}</strong>
      </article>

      <article class="summary-card">
        <span>Selesai</span>
        <strong>{{ completedCount }}</strong>
      </article>
    </div>

    <section v-if="showForm" class="form-section">
      <TaskForm
        :initial-task="editingTask"
        :submitting="isSaving"
        @submit="handleSubmit"
        @cancel="showForm = false; editingTask = null"
        />
    </section>

    <div class="task-section">
      <div class="task-section-header">
        <div>
          <h2>Daftar Tugas</h2>
          <p>Semua tugas yang tersimpan di perangkatmu.</p>
        </div>

        <SearchBar @search="searchQuery = $event" />
      </div>

      <p v-if="actionError" class="error-message">
        {{ actionError }}
      </p>

      <p v-if="error" class="error-message">
        {{ error }}
      </p>

      <div v-if="isLoading" class="empty-state">
        Memuat tugas...
      </div>

      <div v-else-if="filteredTasks.length > 0" class="task-list">
        <TaskCard
          v-for="task in filteredTasks"
          :key="task.id"
          :task="task"
          @toggle="toggleTask"
          @edit="openEditForm"
          @delete="handleDelete"
        />
      </div>

      <div v-else class="empty-state">
        <h3>
          {{ searchQuery ? 'Tugas tidak ditemukan' : 'Belum ada tugas' }}
        </h3>

        <p>
          {{
            searchQuery
              ? 'Periksa kembali Task ID yang kamu masukkan.'
              : 'Mulai dengan menambahkan tugas pertamamu.'
          }}
        </p>

        <button
          v-if="!searchQuery"
          class="add-button"
          @click="openAddForm"
        >
          + Buat Tugas Pertama
        </button>
      </div>
    </div>
  </section>
  <ConfirmDialog
  :show="showDeleteDialog"
  title="Hapus tugas?"
  message="Tugas ini akan dihapus secara permanen dari perangkatmu. Tindakan ini tidak dapat dibatalkan."
  confirm-text="Ya, hapus"
  cancel-text="Batal"
  @confirm="confirmDelete"
  @cancel="cancelDelete"
/>
</template>

<style scoped>
.dashboard {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 35px;
}

.eyebrow {
  color: var(--color-muted);
  font-size: 11px;
  letter-spacing: 1.5px;
}

.dashboard-header h1 {
  margin: 10px 0 6px;
  color: var(--color-text);
  font-size: 32px;
}

.dashboard-header p,
.task-section-header p {
  margin: 0;
  color: var(--color-muted);
  font-size: 13px;
}

.add-button {
  padding: 12px 17px;
  border: none;
  border-radius: 10px;
  background: var(--color-primary);
  color: white;
  font-size: 13px;
  cursor: pointer;
}

.add-button:hover {
  background: var(--color-primary-hover);
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 35px;
}

.summary-card {
  padding: 22px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.summary-card span {
  display: block;
  color: var(--color-muted);
  font-size: 12px;
}

.summary-card strong {
  display: block;
  margin-top: 12px;
  color: var(--color-text);
  font-size: 29px;
}

.form-section {
  margin-bottom: 30px;
}

.task-section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.task-section-header h2 {
  margin: 0 0 6px;
  color: var(--color-text);
  font-size: 19px;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.empty-state {
  padding: 45px 20px;
  text-align: center;
  background: var(--color-surface);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-lg);
  color: var(--color-muted);
}

.empty-state h3 {
  margin: 0 0 8px;
  color: var(--color-text);
}

.empty-state p {
  margin: 0 0 18px;
  font-size: 13px;
}

.error-message {
  margin-bottom: 15px;
  color: var(--color-danger);
  font-size: 13px;
}

@media (max-width: 800px) {
  .task-section-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .task-section-header :deep(.search-bar) {
    max-width: none;
  }
}

@media (max-width: 600px) {
  .dashboard-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .dashboard-header h1 {
    font-size: 27px;
  }

  .summary-grid {
    gap: 9px;
  }

  .summary-card {
    padding: 14px;
  }

  .summary-card strong {
    font-size: 23px;
  }
}
</style>
