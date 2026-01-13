<script lang="ts" setup>
    const props = defineProps({
        data:{ type: Object as PropType<any>, default: () => ({}) },
    });
    const {show,title,stateForm} = useModal();
 
    const showModal = (judul:string,state:string) =>{
        title.value =judul
        stateForm.value = state
        show.value =true; 
    }

    const emit = defineEmits(['info']);
    const info = () =>{
         emit('info',props.data);
    }
</script>
<template>
    <div class="space-y-2 flex flex-col relative" > 
        <div class="absolute top-0 right-1 "  >
            <UPopover mode="click">
                <template #default>
                    <button type="button" class=" cursor-pointer">
                        <UIcon name="i-pepicons-pencil-dots-x" />
                    </button>
                </template>

                <template #content>
                    <div class=" px-4 py-2 text-xs">
                        <ul class="space-y-1 flex flex-col">
                            <li  class="inline-flex items-center space-x-1.5 cursor-pointer hover:text-gray-500"><UIcon name="material-symbols:delete-outline"></UIcon> <span>Delete</span></li>
                            <li @click="showModal('Update folder','folder')" class="inline-flex items-center space-x-1.5 cursor-pointer hover:text-gray-500"><UIcon name="uil:edit"></UIcon> <span>Ubah Nama</span></li>
                            <li @click="info" class="inline-flex items-center space-x-1.5 cursor-pointer hover:text-gray-500"><UIcon name="material-symbols:info-outline-rounded"></UIcon> <span>Info</span></li>
                        </ul>
                    </div>
                </template>
            </UPopover> 
        </div>
        <NuxtLink :href="'/'+data.slug" >
            <div class=" flex items-center justify-center border border-gray-200  h-20 rounded-md">
                <UIcon name="i-ri-folder-5-fill" class=" w-10 h-10 bg-gray-700 "  ></UIcon> 
            </div> 
            <p class="line-clamp-1 text-xs mt-1">{{ data.title }}</p>
    
        </NuxtLink>
    </div>
</template>