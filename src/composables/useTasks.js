
import { ref } from 'vue'

import {
  addTask,
  getAllTasks,
  updateTask,
  deleteTask,
} from '../services/taskStorage'

export function useTasks() {
  const tasks = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  async function loadTasks() {
    isLoading.value = true
    error.value = null

    try {
      tasks.value = await getAllTasks()
    } catch (err) {
      error.value = 'Gagal mengambil data tugas.'
      console.error(err)
    } finally {
      isLoading.value = false
    }
  }

  async function createTask(taskData) {
    const newTask = {
      id: `TSK-${Date.now()}`,
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    await addTask(newTask)
    tasks.value.push(newTask)

    return newTask
  }

  async function editTask(task) {
    await updateTask(task)

    const index = tasks.value.findIndex(
      (item) => item.id === task.id
    )

    if (index !== -1) {
      tasks.value[index] = task
    }
  }

  async function removeTask(taskId) {
    await deleteTask(taskId)

    tasks.value = tasks.value.filter(
      (task) => task.id !== taskId
    )
  }

  async function toggleTask(task) {
    const updatedTask = {
      ...task,
      completed: !task.completed,
    }

    await editTask(updatedTask)
  }

  return {
    tasks,
    isLoading,
    error,
    loadTasks,
    createTask,
    editTask,
    removeTask,
    toggleTask,
  }
}
