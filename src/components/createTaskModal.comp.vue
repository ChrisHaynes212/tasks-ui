<script setup lang="ts">
import { reactive, ref } from 'vue'
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import { useTaskStore } from '../stores/task.store'

interface Emits {
    (e: 'created'): void
}

const emit = defineEmits<Emits>()
const open = defineModel<boolean>('open', { required: true })

const schema = z.object({
    name: z.string().min(1, 'Name is required'),
    description: z.string().optional().or(z.literal('')),
    dueAt: z.any().optional()
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
    name: '',
    description: '',
    dueAt: undefined
})

const taskStore = useTaskStore()
const form = ref()

async function onSubmit(event: FormSubmitEvent<Schema>) {
    try {
        await taskStore.createTask({
            name: event.data.name,
            description: event.data.description || undefined,
            dueAt: event.data.dueAt?.toString()
        })
        open.value = false
        state.name = ''
        state.description = ''
        state.dueAt = undefined
        emit('created')
    } catch (error) {
        console.error('Failed to create task:', error)
    }
}

function onCancel() {
    open.value = false
    state.name = ''
    state.description = ''
    state.dueAt = undefined
}

function handleCreate() {
    form.value?.submit()
}
</script>

<template>
    <UModal v-model:open="open" title="Create Task" :close="false" :dismissible="false">
        <template #body>
            <UForm ref="form" :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
                <UFormField label="Name" name="name" required>
                    <UInput v-model="state.name" placeholder="Task name" class="w-full" />
                </UFormField>

                <UFormField label="Description" name="description">
                    <UTextarea v-model="state.description" placeholder="Task description" class="w-full" />
                </UFormField>

                <UFormField label="Due Date" name="dueAt">
                    <UInputDate v-model="state.dueAt" class="w-full" />
                </UFormField>
            </UForm>
        </template>

        <template #footer>
            <div class="flex justify-end gap-2 w-full">
                <UButton color="primary" @click="handleCreate">
                    Create
                </UButton>
                <UButton color="neutral" variant="outline" @click="onCancel">
                    Cancel
                </UButton>
            </div>
        </template>
    </UModal>
</template>