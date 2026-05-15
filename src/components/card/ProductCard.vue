<template>
  <Card :style="{ width: '100%', minWidth: '200px', maxWidth: '220px' }">
    <template #header>
      <img :src="'https://picsum.photos/200'" class="w-full object-cover cursor-pointer" />
    </template>
    <template #title>
      <h1>{{ product?.name }}</h1> </template
    >;
    <template #content>
      <p>{{ product?.description }}</p>
      <p>R$:{{ product?.price.toFixed(2).replace('.', ',') }}</p>
    </template>
    <template #footer>
      <div class="flex flex-row-reverse">
        <Button @click.stop="addItem(product!)">Adicionar</Button>
      </div>
    </template>
  </Card>
</template>
<script setup lang="ts">
import { Product } from '@/model/product.model'

const props = defineProps<{
  product?: Product
}>()

const emit = defineEmits<{
  (e: 'add-to-cart', product: Product): void
}>()

function addItem(product: Product) {
  emit('add-to-cart', product)
}
</script>