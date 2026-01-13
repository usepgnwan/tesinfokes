
<script lang="ts" setup>
    const props = defineProps({
        data:{ type: Object as PropType<any>, default: () => ({}) },
    });
</script>
<template>
    <div class="sticky top-24 space-y-2  w-full">  
        <div class="flex items-center flex-col justify-center p-4  w-full  ">
            <UIcon name="i-ri-folder-5-fill" class=" w-15 h-15 bg-gray-700"></UIcon> 
            <h5 class="font-semibold">{{ data.title }}</h5>
        </div>
        <p>Created At : {{ data.created_at }} </p>
        <p>Updated At :{{ data.updated_at }} </p>
        <p>Location : {{ data.total }}</p>
    </div>
</template>