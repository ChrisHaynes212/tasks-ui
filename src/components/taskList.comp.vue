<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useTaskStore } from '../stores/task.store'
import TaskCard from './taskCard.comp.vue'
import CreateTaskModal from './createTaskModal.comp.vue'

const taskStore = useTaskStore()
const showCompleted = ref(false)
const createModalOpen = ref(false)

onMounted(() => {
    taskStore.fetchTasks(showCompleted.value)
})

watch(showCompleted, (newValue) => {
    taskStore.fetchTasks(newValue)
})

const handleComplete = async (id: string) => {
    await taskStore.completeTask(id)
}

const handleDelete = async (id: string) => {
    await taskStore.deleteTask(id)
}

const handleEdit = (id: string) => {
    console.log('Edit task:', id)
}

const handleCreate = () => {
    createModalOpen.value = true
}

const handleTaskCreated = () => {
    taskStore.fetchTasks(showCompleted.value)
}
</script>

<template>
    <div class="space-y-6">
        <div class="flex justify-between items-center">
            <UCheckbox v-model="showCompleted" label="Show completed tasks" />
            <UButton color="primary" @click="handleCreate">
                Create Task
            </UButton>
        </div>

        <div class="space-y-3">
            <TaskCard v-for="task in taskStore.tasks" :key="task.id" :task="task" @complete="handleComplete"
                @delete="handleDelete" @edit="handleEdit" />
        </div>

        <CreateTaskModal v-model:open="createModalOpen" @created="handleTaskCreated" />
    </div>
</template>