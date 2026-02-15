<script setup lang="ts">
import { en_gb } from '@nuxt/ui/locale'
</script>

<template>
  <UApp :locale="en_gb">
    <UHeader :toggle="{ class: 'hidden' }">
      <template #left>
        <h1 class="text-xl font-bold">Tasks App</h1>
      </template>
    </UHeader>

    <UMain>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <RouterView />
      </div>
    </UMain>

    <UFooter>
      <template #left>
        <p class="text-sm text-gray-500">© 2026 Tasks App</p>
      </template>
    </UFooter>
  </UApp>
</template>