<script setup lang="ts">
import { useRoute, useError } from '#imports'
import type { BreadcrumbItem,FormSubmitEvent } from '@nuxt/ui'
import * as z from 'zod'
import { useData } from '../composables/useData';

const { fetchFolders ,postFolders} = useFolderData();
const { dataFolder, parent_id} = useData()
const route = useRoute()

const slug = ref<string[]>(  Array.isArray(route.params.slug)  ? route.params.slug  : route.params.slug    ? [route.params.slug]: [] )
 
const items = computed<BreadcrumbItem[]>(() => {
  return slug.value.map((v, i) => ({
    label: v,
    to: '/' + slug.value.slice(0, i + 1).join('/')
  }))
})
 
watchEffect(() => {
  if (slug.value.length > 2) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Page Not Found'
    })
  }
})
 
watch(
  () => route.params.slug,
  async (val) => {
          slug.value = Array.isArray(val)  ? val   : val  ? [val] : [] 
          await fetchFolders(slug.value).then((v)=> {   
            if(v.status =="error"){
                dataFolder.value = []
            } else{
                dataFolder.value = v.data
            }  
          })  
  }
)
 

const {show,title,stateForm} = useModal();
 
const showModal = (judul:string,state:string) =>{
    title.value =judul
    stateForm.value = state
    show.value =true; 
}
  
const state = reactive({
  title: '',
  parent_id: parent_id,
  file: null as File | null
})

const schema = computed(() => {
  if (stateForm.value === 'folder') {
    return z.object({
      title: z.string().min(1, 'Nama Folder wajib diisi')
    })
  }

  return z.object({
    file: z.instanceof(File, { message: 'File wajib diupload' })
  })
})

type Schema = z.output<typeof schema>

const toast = useToast()
async function onSubmit(event: FormSubmitEvent<Schema>) { 
  try{
    postFolders(event.data)
    toast.add({ title: 'Success', description: 'The form has been submitted.', color: 'success' })
    show.value = false

    await fetchFolders(slug.value).then((v)=> {   
        if(v.status =="error"){
            dataFolder.value = []
        } else{
            dataFolder.value = v.data
        }  
    })  
  }catch(e){
    toast.add({ title: 'Warning', description: 'failed.', color: 'warning' })
  }
} 
onMounted(()=>{  
    (async()=>{
        await fetchFolders(slug.value).then((v)=> {   
          if(v.status =="error"){
              dataFolder.value = []
          } else{
              dataFolder.value = v.data
          } 
        }) 
    })()
 
})
 
</script>

<template>
    <section class="min-h-screen flex text-muted text-xs"> 
        <div class="w-full">
            <div class="min-h-20 border-b border-b-gray-100 p-4 flex items-center  sticky top-0 z-30 bg-white"> 
                <div class="w-full bg-gray-100 rounded-2xl p-2 px-3 flex space-x-1.5 items-center justify-between">
                    <div class="flex space-x-1.5">
                        <NuxtLink href="/" class="inline-flex items-center space-x-2 font-semibold">
                            <UIcon  name="i-material-symbols-monitor-outline" ></UIcon> <span>&nbsp;Root</span> <span v-if="slug.length> 0"> &nbsp;/&nbsp;</span>
                        </NuxtLink>
                        <UBreadcrumb :items="items">
                            <template #separator>
                            <span class="mx-2 text-muted">/</span>
                            </template>
                        </UBreadcrumb>
                    </div>
                    <div class="flex space-x-1.5">
                        <button class="rounded-xl inline-flex items-center bg-white px-4 text-sm space-x-2 cursor-pointer" @click="showModal('Created Folder','folder')">
                            <UIcon name="i-material-symbols-folder-outline" ></UIcon>
                            <span>Create</span>
                        </button>
                        <button class="rounded-xl inline-flex items-center bg-white px-4 text-sm space-x-2 cursor-pointer" @click="showModal('Upload File','file')">
                            <UIcon name="i-line-md-cloud-alt-upload-filled-loop" ></UIcon>
                            <span>Upload</span>
                        </button>
                           <UInput icon="i-lucide-search" size="md" variant="outline" placeholder="Search..." class="text-base"/>
                    </div>
                </div>  
            </div>
            <div class="p-4">
                  <slot />
            </div>
        </div>
        <UModal  v-model:open="show" :title="title"> 
            <template #body> 
                 <UForm :schema="schema" :state="state" class="space-y-4 w-full" @submit="onSubmit">
                    <UFormField label="Nama Folder" name="title" v-if="stateForm == 'folder'">
                        <UInput v-model="state.title" class="w-full" placeholder="Nama Folder"/>
                    </UFormField>  

                    <UFormField  name="file" v-if="stateForm == 'file'"> 
                        <UFileUpload v-model="state.file" class=" min-h-48 w-full" />
                    </UFormField>
                     
                    <UButton type="submit" class="w-full !text-center !justify-center">
                         Submit
                    </UButton>
                </UForm>
            </template>
        </UModal>
    </section>

</template>