<script setup lang="ts">
interface Task {
    id: string
    name: string
    description: string | null
    dueAt: string | null
    completedAt: string | null
    createdAt: string
}

interface Props {
    task: Task
}

interface Emits {
    (e: 'complete', id: string): void
    (e: 'delete', id: string): void
    (e: 'edit', id: string): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const formatDate = (date: string | null) => {
    if (!date) return null
    return new Date(date).toLocaleDateString('en-GB')
}
</script>

<template>
    <UCard>
        <template #header>
            <div class="flex justify-between items-center">
                <div class="flex items-center gap-2">
                    <UBadge :color="task.completedAt ? 'success' : 'neutral'">
                        {{ task.completedAt ? 'Completed' : 'Incomplete' }}
                    </UBadge>
                    <h3 class="text-lg font-semibold">
                        {{ task.name }}
                    </h3>
                </div>

                <div class="flex gap-2">
                    <UButton v-if="!task.completedAt" color="success" size="sm" @click="emit('complete', task.id)">
                        Complete
                    </UButton>
                    <UButton color="neutral" variant="soft" size="sm" @click="emit('edit', task.id)">
                        Edit
                    </UButton>
                    <UButton color="error" variant="soft" size="sm" @click="emit('delete', task.id)">
                        Delete
                    </UButton>
                </div>
            </div>
        </template>

        <div class="text-gray-400">
            {{ task.description || 'No description' }}
        </div>

        <div class="flex gap-4 mt-4 text-sm text-gray-400">
            <span>
                Due: {{ formatDate(task.dueAt) || 'No due date' }}
            </span>
            <span v-if="task.completedAt">
                Completed: {{ formatDate(task.completedAt) }}
            </span>
        </div>
    </UCard>
</template>