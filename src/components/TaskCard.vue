
<script setup>
defineProps({
  task: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits([
  'toggle',
  'edit',
  'delete',
])
</script>

<template>
  <article class="task-card">
    <div class="task-main">
      <button
        class="task-checkbox"
        :class="{ completed: task.completed }"
        @click="emit('toggle', task)"
        :aria-label="task.completed ? 'Tandai belum selesai' : 'Tandai selesai'"
      >
        <span v-if="task.completed">✓</span>
      </button>

      <div class="task-info">
        <span class="task-id">{{ task.id }}</span>

        <h3 :class="{ 'task-title-completed': task.completed }">
          {{ task.title }}
        </h3>

        <p>{{ task.description }}</p>

        <div class="task-meta">
          <span>{{ task.category }}</span>
          <span v-if="task.deadline">
            Deadline: {{ task.deadline }}
          </span>
        </div>
      </div>
    </div>

    <div class="task-actions">
      <button @click="emit('edit', task)">
        Edit
      </button>

      <button
        class="delete-button"
        @click="emit('delete', task.id)"
      >
        Hapus
      </button>
    </div>
  </article>
</template>

<style scoped>
.task-card {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  padding: 22px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: border-color 0.2s ease;
}

.task-card:hover {
  border-color: var(--color-primary);
}

.task-main {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  min-width: 0;
}

.task-checkbox {
  width: 21px;
  height: 21px;
  flex-shrink: 0;
  border: 1.5px solid var(--color-muted);
  border-radius: 7px;
  background: transparent;
  color: white;
  cursor: pointer;
}

.task-checkbox.completed {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.task-info {
  min-width: 0;
}

.task-id {
  color: var(--color-muted);
  font-size: 11px;
}

.task-info h3 {
  margin: 5px 0;
  font-size: 16px;
  color: var(--color-text);
}

.task-info p {
  margin: 0;
  color: var(--color-muted);
  font-size: 13px;
}

.task-title-completed {
  text-decoration: line-through;
  opacity: 0.6;
}

.task-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
  color: var(--color-muted);
  font-size: 11px;
}

.task-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.task-actions button {
  padding: 7px 11px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: transparent;
  color: var(--color-text);
  font-size: 12px;
  cursor: pointer;
}

.task-actions .delete-button {
  color: var(--color-danger);
}

@media (max-width: 600px) {
  .task-card {
    flex-direction: column;
  }
}
</style>
