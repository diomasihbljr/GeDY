
<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useTasks } from '../composables/useTasks'

const PROFILE_KEY = 'taskly-profile'

const defaultProfile = {
  fullName: '',
  username: '',
  email: '',
  bio: '',
  avatar: '',
  memberSince: new Date().toISOString(),
}

const profile = reactive({ ...defaultProfile })

const { tasks, loadTasks } = useTasks()

const message = ref('')
const errorMessage = ref('')
const fileInput = ref(null)

const totalTasks = computed(() => tasks.value.length)

const completedTasks = computed(() => {
  return tasks.value.filter((task) => task.completed).length
})

const memberDate = computed(() => {
  return new Date(profile.memberSince).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
})

// Mengambil profil dari localStorage
onMounted(() => {
  try {
    const savedProfile = localStorage.getItem(PROFILE_KEY)

    if (savedProfile) {
      Object.assign(profile, JSON.parse(savedProfile))
    }
  } catch (err) {
    errorMessage.value = 'Gagal membaca data profil.'
    console.error(err)
  }

  loadTasks()
})

// Membuka pemilih foto
function openFilePicker() {
  fileInput.value?.click()
}

// Mengganti foto profil
function handleAvatarChange(event) {
  const file = event.target.files[0]

  if (!file) return

  if (!file.type.startsWith('image/')) {
    errorMessage.value = 'File harus berupa gambar.'
    event.target.value = ''
    return
  }

  if (file.size > 1024 * 1024) {
    errorMessage.value = 'Ukuran foto maksimal 1 MB.'
    event.target.value = ''
    return
  }

  const reader = new FileReader()

  reader.onload = () => {
    profile.avatar = reader.result
    message.value = 'Foto profil berhasil dipilih.'
    errorMessage.value = ''
  }

  reader.onerror = () => {
    errorMessage.value = 'Gagal membaca foto.'
  }

  reader.readAsDataURL(file)
}

// Menyimpan perubahan profil
function saveProfile() {
  try {
    errorMessage.value = ''

    localStorage.setItem(
      PROFILE_KEY,
      JSON.stringify(profile)
    )

    message.value = 'Profil berhasil disimpan.'
  } catch (err) {
    message.value = ''
    errorMessage.value = 'Gagal menyimpan profil. Penyimpanan browser mungkin penuh.'
    console.error(err)
  }
}
</script>

<template>
  <section class="profile-page">
    <header class="page-header">
      <span class="eyebrow">WORKSPACE / ACCOUNT</span>
      <h1>My Profile</h1>
      <p>Kelola informasi dan identitas akun Taskly kamu.</p>
    </header>

    <div class="profile-layout">
      <section class="profile-card">
        <div class="avatar-section">
          <div class="avatar-wrapper">
            <img
              v-if="profile.avatar"
              :src="profile.avatar"
              alt="Foto profil"
              class="avatar"
            />

            <div v-else class="avatar avatar-placeholder">
              <span>
                {{
                  profile.fullName
                    ? profile.fullName.charAt(0).toUpperCase()
                    : '?'
                }}
              </span>
            </div>

            <button
              class="avatar-edit"
              type="button"
              @click="openFilePicker"
              aria-label="Ganti foto profil"
            >
              ✎
            </button>
          </div>

          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            hidden
            @change="handleAvatarChange"
          />

          <h2>{{ profile.fullName || 'Your Name' }}</h2>

          <p>
            {{ profile.username ? '@' + profile.username : '@username' }}
          </p>

          <button
            class="change-photo"
            type="button"
            @click="openFilePicker"
          >
            Ganti Foto Profil
          </button>
        </div>

        <div class="member-info">
          <span>MEMBER SINCE</span>
          <strong>{{ memberDate }}</strong>
        </div>
      </section>

      <div class="profile-content">
        <section class="content-card">
          <div class="section-heading">
            <div>
              <h2>Personal Information</h2>
              <p>Informasi dasar mengenai profil kamu.</p>
            </div>
          </div>

          <form @submit.prevent="saveProfile">
            <div class="form-grid">
              <div class="form-group">
                <label for="fullName">Full Name</label>
                <input
                  id="fullName"
                  v-model="profile.fullName"
                  type="text"
                  placeholder="Nama lengkap"
                  maxlength="60"
                />
              </div>

              <div class="form-group">
                <label for="username">Username</label>
                <input
                  id="username"
                  v-model="profile.username"
                  type="text"
                  placeholder="username"
                  maxlength="30"
                />
              </div>

              <div class="form-group full-width">
                <label for="email">Email Address</label>
                <input
                  id="email"
                  v-model="profile.email"
                  type="email"
                  placeholder="nama@email.com"
                  maxlength="100"
                />
              </div>

              <div class="form-group full-width">
                <label for="bio">About Me</label>
                <textarea
                  id="bio"
                  v-model="profile.bio"
                  placeholder="Ceritakan sedikit tentang dirimu..."
                  rows="4"
                  maxlength="250"
                ></textarea>

                <span class="character-count">
                  {{ profile.bio.length }}/250
                </span>
              </div>
            </div>

            <p v-if="message" class="success-message">
              {{ message }}
            </p>

            <p v-if="errorMessage" class="error-message">
              {{ errorMessage }}
            </p>

            <div class="form-actions">
              <button class="save-button" type="submit">
                Simpan Perubahan
              </button>
            </div>
          </form>
        </section>

        <section class="content-card">
          <div class="section-heading">
            <div>
              <h2>Task Overview</h2>
              <p>Ringkasan aktivitas tugas kamu.</p>
            </div>
          </div>

          <div class="stats-grid">
            <div class="stat-item">
              <span>Total Tasks</span>
              <strong>{{ totalTasks }}</strong>
            </div>

            <div class="stat-item">
              <span>Completed</span>
              <strong>{{ completedTasks }}</strong>
            </div>

            <div class="stat-item">
              <span>Pending</span>
              <strong>{{ totalTasks - completedTasks }}</strong>
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>
</template>

<style scoped>
.profile-page {
  max-width: 1100px;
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

.profile-layout {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  align-items: start;
  gap: 22px;
}

.profile-card,
.content-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.profile-card {
  padding: 26px 20px;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.avatar-wrapper {
  position: relative;
  width: 112px;
  height: 112px;
  margin-bottom: 17px;
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.avatar-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #D9D2C5;
  color: #65775B;
  font-size: 38px;
}

.avatar-edit {
  position: absolute;
  right: 0;
  bottom: 3px;
  width: 33px;
  height: 33px;
  border: 2px solid var(--color-surface);
  border-radius: 50%;
  background: var(--color-primary);
  color: white;
  cursor: pointer;
}

.avatar-section h2 {
  margin: 0;
  color: var(--color-text);
  font-size: 18px;
}

.avatar-section p {
  margin: 6px 0 13px;
  color: var(--color-muted);
  font-size: 13px;
}

.change-photo {
  padding: 8px 13px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: transparent;
  color: var(--color-primary);
  font-size: 12px;
  cursor: pointer;
}

.member-info {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid var(--color-border);
}

.member-info span {
  color: var(--color-muted);
  font-size: 10px;
  letter-spacing: 1px;
}

.member-info strong {
  color: var(--color-text);
  font-size: 13px;
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.content-card {
  padding: 25px;
}

.section-heading {
  margin-bottom: 23px;
}

.section-heading h2 {
  margin: 0 0 6px;
  color: var(--color-text);
  font-size: 17px;
}

.section-heading p {
  margin: 0;
  color: var(--color-muted);
  font-size: 12px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 19px 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.full-width {
  grid-column: 1 / -1;
}

.form-group label {
  color: var(--color-text);
  font-size: 12px;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 11px 12px;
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

.character-count {
  align-self: flex-end;
  color: var(--color-muted);
  font-size: 10px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 23px;
}

.save-button {
  padding: 11px 17px;
  border: none;
  border-radius: 9px;
  background: var(--color-primary);
  color: white;
  font-size: 12px;
  cursor: pointer;
}

.save-button:hover {
  background: var(--color-primary-hover);
}

.success-message,
.error-message {
  margin: 15px 0 0;
  font-size: 12px;
}

.success-message {
  color: var(--color-primary);
}

.error-message {
  color: var(--color-danger);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border-radius: 11px;
  background: var(--color-background);
}

.stat-item span {
  color: var(--color-muted);
  font-size: 11px;
}

.stat-item strong {
  color: var(--color-text);
  font-size: 25px;
}

@media (max-width: 850px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }

  .profile-card {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }

  .member-info {
    margin-top: 0;
    padding: 20px;
    border-top: none;
    border-left: 1px solid var(--color-border);
  }
}

@media (max-width: 550px) {
  .profile-card {
    grid-template-columns: 1fr;
  }

  .member-info {
    margin-top: 20px;
    padding: 17px 0 0;
    border-top: 1px solid var(--color-border);
    border-left: none;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .full-width {
    grid-column: auto;
  }

  .content-card {
    padding: 19px;
  }

  .stats-grid {
    gap: 8px;
  }

  .stat-item {
    padding: 11px;
  }

  .stat-item strong {
    font-size: 21px;
  }
}
</style>
