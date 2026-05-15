<template>
  <div class='flex flex-col min-h-screen'>
		<Menubar :model="items" />
    
    <div class='flex-1'>
      <RouterView />
    </div>
  </div>
</template>

<script setup lang="ts">
import Menubar from 'primevue/menubar'
import { useRouter } from 'vue-router'
import type { MenuItem } from 'primevue/menuitem'

const router = useRouter()
const items: MenuItem[] = [
  {
    label: 'Home',
    command: () => router.push('/')
  },
  {
    label: 'Produtos',
    command: () => router.push('/products')
  }
]
</script>