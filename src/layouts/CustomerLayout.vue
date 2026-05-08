<template>
  <div class='flex flex-col min-h-screen'>
		<Menubar :model="items" />

    <div class='flex-1'>
      <RouterView />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Menubar from 'primevue/menubar'

export default defineComponent({
  components: {
    Menubar
  },
  data() {
    return {
      items: [
        {
          label: 'Home',
          command: () => this.$router.push('/'),
        },
        {
          label: 'Produtos',
          command: () => this.$router.push('/products'),
        },
        {
          label: 'Admin',
          command: () => this.$router.push('/admin'),
        },
      ],
    }
  },
})
</script>