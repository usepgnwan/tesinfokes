<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

useSeoMeta({
  title: 'Page not found',
  description: 'We are sorry but this page could not be found.'
})

useHead({
  htmlAttrs: {
    lang: 'en'
  }
})
 
</script>

<template>
  <UApp> 
    <div class="flex w-full flex-col  h-screen items-center justify-center" v-if="props.error.statusCode == 404">
    
        <div class="text-center  inset-x-0 space-y-2"> 
          <h3 class="text-7xl font-semibold">404</h3>
          <p class="text-gray-400">Maks Folder 3 tingkat.</p>
          <NuxtLink href="/">Back</NuxtLink>
        </div>

    </div>
   
  </UApp>
</template>
