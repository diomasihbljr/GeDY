
<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  initialTask: {
    type: Object,
    default: null,
  },
  submitting: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  title: '',
  description: '',
  category: '',
  deadline: '',
})

const errors = reactive({
  title: '',
  description: '',
  category: '',
  deadline: '',
})

const isSubmitting = ref(false)

watch(
  () => props.initialTask,
  (task) => {
    if (task) {
      form.title = task.title || ''
      form.description = task.description || ''
      form.category = task.category || ''
      form.deadline = task.deadline || ''
    } else {
      resetForm()
    }

    clearErrors()
  },
  { immediate: true }
)

function resetForm() {
  form.title = ''
  form.description = ''
  form.category = ''
  form.deadline = ''
  clearErrors()
}

function clearErrors() {
  errors.title = ''
  errors.description = ''
  errors.category = ''
  errors.deadline = ''
}

function validateForm() {
  clearErrors()

  const title = form.title.trim()
  const description = form.description.trim()
  const category = form.category.trim()

  if (!title) {
    errors.title = 'Nama tugas wajib diisi.'
  } else if (title.length > 100) {
    errors.title = 'Nama tugas maksimal 100 karakter.'
  }

  if (description.length > 500) {
    errors.description = 'Deskripsi maksimal 500 karakter.'
  }

  if (category.length > 40) {
    errors.category = 'Kategori maksimal 40 karakter.'
  }

  if (form.deadline) {
    const selectedDate = new Date(`${form.deadline}T00:00:00`)
    const isValidDate =
      !Number.isNaN(selectedDate.getTime()) &&
      selectedDate.toISOString().slice(0, 10) === form.deadline

    if (!isValidDate) {
      errors.deadline = 'Tanggal deadline tidak valid.'
    }
  }

  return !Object.values(errors).some(Boolean)
}

async function handleSubmit() {
  if (isSubmitting.value) return

  if (!validateForm()) return

  isSubmitting.value = true

  try {
    await emit('submit', {
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category.trim(),
      deadline: form.deadline,
    })

  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form class="task-form" @submit.prevent="handleSubmit" novalidate>
    <div class="form-header">
      <h2>{{ initialTask ? 'Edit Task' : 'New Task' }}</h2>

      <p>
        {{ initialTask
          ? 'Perbarui informasi tugas kamu.'
          : 'Tambahkan tugas baru ke daftar pekerjaan.' }}
      </p>
    </div>

    <div class="form-group">
      <label for="task-title">Nama tugas</label>

      <input
        id="task-title"
        v-model="form.title"
        type="text"
        placeholder="Contoh: Belajar Vue.js"
        maxlength="100"
        :aria-invalid="!!errors.title"
        aria-describedby="title-error"
      />

      <small v-if="errors.title" id="title-error" class="error-text">
        {{ errors.title }}
      </small>
    </div>

    <div class="form-group">
      <label for="task-description">Deskripsi</label>

      <textarea
        id="task-description"
        v-model="form.description"
        placeholder="Jelaskan tugas yang ingin dikerjakan..."
        rows="3"
        maxlength="500"
        :aria-invalid="!!errors.description"
        aria-describedby="description-error"
      ></textarea>

      <small
        v-if="errors.description"
        id="description-error"
        class="error-text"
      >
        {{ errors.description }}
      </small>
    </div>

    <div class="form-group">
      <label for="task-category">Kategori</label>

      <input
        id="task-category"
        v-model="form.category"
        type="text"
        placeholder="Contoh: Sekolah, Pribadi"
        maxlength="40"
        :aria-invalid="!!errors.category"
        aria-describedby="category-error"
      />

      <small
        v-if="errors.category"
        id="category-error"
        class="error-text"
      >
        {{ errors.category }}
      </small>
    </div>

    <div class="form-group">
      <label for="task-deadline">Deadline</label>

      <input
        id="task-deadline"
        v-model="form.deadline"
        type="date"
        :aria-invalid="!!errors.deadline"
        aria-describedby="deadline-error"
      />

      <small
        v-if="errors.deadline"
        id="deadline-error"
        class="error-text"
      >
        {{ errors.deadline }}
      </small>
    </div>

    <div class="form-actions">
      <button
        type="button"
        class="cancel-button"
        :disabled="isSubmitting"
        @click="emit('cancel')"
      >
        Batal
      </button>

      <button
        type="submit"
        class="submit-button"
        :disabled="isSubmitting"
      >
        {{
          isSubmitting
            ? 'Menyimpan...'
            : initialTask
              ? 'Simpan Perubahan'
              : 'Tambah Tugas'
        }}
      </button>
    </div>
  </form>
</template>

<style scoped>
.task-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 26px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.form-header h2 {
  margin: 0;
  color: var(--color-text);
  font-size: 20px;
}

.form-header p {
  margin: 7px 0 0;
  color: var(--color-muted);
  font-size: 13px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.form-group label {
  color: var(--color-text);
  font-size: 13px;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 11px 13px;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: transparent;
  color: var(--color-text);
  font: inherit;
  font-size: 13px;
}

.form-group textarea {
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.form-group input[aria-invalid="true"],
.form-group textarea[aria-invalid="true"] {
  border-color: var(--color-danger);
}

.error-text {
  color: var(--color-danger);
  font-size: 12px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.form-actions button {
  padding: 10px 15px;
  border: none;
  border-radius: 9px;
  font-size: 13px;
  cursor: pointer;
}

.cancel-button {
  background: transparent;
  color: var(--color-muted);
}

.submit-button {
  background: var(--color-primary);
  color: white;
}

.form-actions button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
