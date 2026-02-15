<script setup lang="ts">
import { onMounted } from 'vue'
import { useHealthCheckStore } from '../stores/healthCheck.store'

const healthCheckStore = useHealthCheckStore()

onMounted(() => {
    healthCheckStore.fetchHealthCheck()
})
</script>

<template>
    <UCard>
        <template #header>
            <h2 class="text-xl font-semibold">API Health Check</h2>
        </template>

        <div v-if="healthCheckStore.loading" class="flex justify-center">
            <UIcon name="i-heroicons-arrow-path" class="animate-spin text-2xl" />
        </div>

        <UAlert v-else-if="healthCheckStore.error" color="red" variant="soft"
            :title="'Error: ' + healthCheckStore.error" />

        <div v-else-if="healthCheckStore.healthData" class="space-y-2">
            <div class="flex justify-between">
                <span class="font-medium">Status:</span>
                <UBadge color="green">{{ healthCheckStore.healthData.status }}</UBadge>
            </div>
            <div class="flex justify-between">
                <span class="font-medium">Service:</span>
                <span>{{ healthCheckStore.healthData.service }}</span>
            </div>
            <div class="flex justify-between">
                <span class="font-medium">Timestamp:</span>
                <span class="text-sm text-gray-500">{{ healthCheckStore.healthData.timestamp }}</span>
            </div>
        </div>
    </UCard>
</template>