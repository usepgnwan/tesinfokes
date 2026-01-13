 
<script setup lang="ts">
  useHead({
    htmlAttrs: {
      lang: 'id',
    },
    charset: 'utf-8',
    title: 'Infokes Tes',
    titleTemplate: title => (title !== 'Infokes Tes' ? `${title} · infokes` : title),
   
  })
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
