<script lang="ts" setup>
import CardDetails from '~/components/card-details.vue';

const route = useRoute()
const showInfo = ref<Boolean>(false)
const info = ref<any>({})
const getInfo = (data:any) =>{
    showInfo.value =true;
    info.value = data
}

const { dataFolder } = useData()
</script>

<template>
    <section class="flex space-x-10">
        
        <div class="min-h-screen " :class="showInfo?'w-3/4':'w-full'"> 
        
            <div class="grid  gap-5 ":class="showInfo?'grid-cols-5':'grid-cols-6'" v-if="dataFolder.length > 0">
                <CardFolder :data="v" v-on:info="getInfo" v-for="(v,i) in dataFolder" :key="i"/>
            </div>
            <div v-if="dataFolder.length === 0" class="text-center text-2xl">
                    Data masih kosong
            </div>
        </div>
        <div class="border-l border-gray-200 px-4 w-1/4   " v-if="showInfo">
            <button @click="()=>{showInfo = false }" class="  left-2 cursor-pointer sticky  top-24">
                <UIcon name="material-symbols:close-rounded"/>
            </button>
            <CardDetails :data="info"/>
        </div>
    </section>
</template>