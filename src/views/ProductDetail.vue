<template>
  <div v-if="product?.id">
    <ProductCard :product="product" />
  </div>

  <div v-else>
    Não existe esse produto
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

import ProductCard from '@/components/card/ProductCard.vue'
import { Product } from '@/model/product.model'

const route = useRoute()

const productId = route.params.id as string

const product = ref<Product | undefined>()

function getProduct() {
  const foundProduct = [
    new Product('1', 'Guitarra', 'desc', 200, 0.2)
  ].find((p) => p.id === productId)

  product.value = foundProduct
}

onMounted(() => {
  getProduct()
})
</script>