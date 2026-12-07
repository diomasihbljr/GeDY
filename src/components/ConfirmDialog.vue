
<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: 'Konfirmasi Tindakan',
  },
  message: {
    type: String,
    default: 'Apakah kamu yakin ingin melanjutkan?',
  },
  confirmText: {
    type: String,
    default: 'Konfirmasi',
  },
  cancelText: {
    type: String,
    default: 'Batal',
  },
})

const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <Teleport to="body">
    <Transition name="dialog">
      <div
        v-if="show"
        class="dialog-overlay"
        @click.self="emit('cancel')"
        @keydown.esc="emit('cancel')"
      >
        <section
          class="dialog-card"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="dialog-title"
          aria-describedby="dialog-message"
        >
          <div class="dialog-icon">
            !
          </div>

          <div class="dialog-content">
            <h2 id="dialog-title">{{ title }}</h2>
            <p id="dialog-message">{{ message }}</p>
          </div>

          <div class="dialog-actions">
            <button
              class="cancel-button"
              @click="emit('cancel')"
            >
              {{ cancelText }}
            </button>

            <button
              class="confirm-button"
              @click="emit('confirm')"
            >
              {{ confirmText }}
            </button>
          </div>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.dialog-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(35, 40, 32, 0.45);
  backdrop-filter: blur(3px);
}

.dialog-card {
  width: 100%;
  max-width: 390px;
  padding: 28px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.dialog-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  margin-bottom: 20px;
  border-radius: 13px;
  background: #f5e8e4;
  color: var(--color-danger);
  font-size: 21px;
  font-weight: 700;
}

.dialog-content h2 {
  margin: 0 0 9px;
  color: var(--color-text);
  font-size: 19px;
}

.dialog-content p {
  margin: 0;
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.7;
}

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 27px;
}

.dialog-actions button {
  padding: 10px 16px;
  border: none;
  border-radius: 9px;
  font-size: 13px;
  cursor: pointer;
}

.cancel-button {
  background: transparent;
  color: var(--color-muted);
}

.confirm-button {
  background: var(--color-danger);
  color: white;
}

.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.2s ease;
}

.dialog-enter-active .dialog-card,
.dialog-leave-active .dialog-card {
  transition: transform 0.2s ease;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}

.dialog-enter-from .dialog-card,
.dialog-leave-to .dialog-card {
  transform: translateY(10px) scale(0.97);
}

@media (prefers-reduced-motion: reduce) {
  .dialog-enter-active,
  .dialog-leave-active,
  .dialog-enter-active .dialog-card,
  .dialog-leave-active .dialog-card {
    transition: none;
  }
}
</style>
