<template>
  <div class='flex min-h-screen'>
    <div class='w-64 border-r min-h-screen'>
      <Menu :model="items"/>
    </div>
    <div class='flex-1'>
      <RouterView />
    </div>
  </div>
</template>

<script setup lang="ts">
import Menu from 'primevue/menu'
import { useRouter } from 'vue-router'
import type { MenuItem } from 'primevue/menuitem'

const router = useRouter()
const items: MenuItem[] = [
  {
    label: 'Dashboard',
    command: () => router.push('/admin/dashboard'),
  },
  {
    label: 'Produtos',
    command: () => router.push('/admin/products'),
  }
]
</script>