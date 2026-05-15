<template>
  <div class='card'>
    <DataTable :value='products' tableStyle='min-width: 50rem'>
      
      <template #header>
        <span class='text-xl font-bold'>Produtos</span>
      </template>

      <Column field='name' header='Nome'></Column>
      <Column field='description' header='Descrição'></Column>
      <Column field='price' header='Preço'></Column>

      <template #footer>
        Total: {{ products.length }}
      </template>

    </DataTable>
  </div>
</template>

<script setup lang='ts'>
import { Product } from '@/model/product.model'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

const products = [
  new Product('1', 'Guitarra', '22 trastes', 200, 0.05),
  new Product('2', 'Guitarra2', '22 trastes', 200, 0.05),
]

</script>