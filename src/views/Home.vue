<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { Product } from '@/model/product.model'
import { Cart } from '@/model/cart.model'

import ProductCard from '@/components/card/ProductCard.vue'
import CartItem from '@/components/card/CartItem.vue'

const router = useRouter()

const cart = ref(new Cart())

const products = ref([
  new Product('1', 'Guitarra', '22 trastes', 200, 0.05),
  new Product('2', 'Guitarra2', '22 trastes', 200, 0.05),
])

function addItem(item: Product) {
  cart.value.addItem(item)
}

function decItem(item: Product) {
  cart.value.decrementItem(item)
}

function removeItem(item: Product) {
  cart.value.removeItem(item)
}

function goToDetail(product: Product) {
  router.push({
    path: `/products/${product.id}`,
  })
}
</script>

<template>
  <main>
    <section class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      <div v-for="product in products" :key="product.id">
        <div @click="goToDetail(product)">
          <ProductCard :product="product" @add-to-cart="addItem" />
        </div>
      </div>
    </section>
  </main>

  <div>
    <h1>Carrinho</h1>

    <div v-if="cart.list.length > 0" class="flex flex-col gap-4">
      <div v-for="item in cart.list" :key="item.product.id">
        <CartItem
          :item="item"
          @decrementItem="decItem"
          @removeItem="removeItem"
        />
      </div>
    </div>

    <div
      v-else
      class="border border-slate-500 bg-slate-400 rounded-sm h-64 w-1/2 flex items-center justify-center"
    >
      <h1>
        {{ 'Não existe itens no carrinho. Vamos comprar?' }}
      </h1>
    </div>

    <p>total: {{ cart.getTotalPrice() }}</p>
  </div>

  <Button :label="'Primevue'" />
</template>