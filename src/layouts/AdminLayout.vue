<template>
  <div class='flex min-h-screen'>
    
    <div class='w-64 border-r min-h-screen'>
      <Menu :model='items'/>
    </div>

    <div class='flex-1'>
      <RouterView />
    </div>

  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Menu from 'primevue/menu'

export default defineComponent({
  components: {
    Menu
  },
  data() {
    return {
      items: [
        {
          label: 'Dashboard',
          icon: 'pi pi-home',
          command: () => this.$router.push('/admin/dashboard'),
        },
        {
          label: 'Produtos',
          icon: 'pi pi-shopping-bag',
          command: () => this.$router.push('/admin/products'),
        }
      ]
    }
  }
})
</script>