import AdminLayout from '@/layouts/AdminLayout.vue'
import CustomerLayout from '@/layouts/CustomerLayout.vue'
import Dashboard from '@/views/admin/Dashboard.vue'
import ProductsAdmin from '@/views/admin/ProductsAdmin.vue'
import Home from '@/views/Home.vue'
import ProductDetail from '@/views/ProductDetail.vue'
import Products from '@/views/Products.vue'
import Register from '@/views/Register.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/register',
      component: Register
    },
    {
      path: '/',
      component: CustomerLayout,
      children: [
        {
          path: '',
          component: Home
        },
        {
          path: 'products',
          component: Products
        },
        {
          path: 'products/:id',
          component: ProductDetail,
          meta: { auth: true }
        }
     ]
    },
    {
      path: '/admin',
      meta: { auth: true },
      component: AdminLayout,
      children: [
        {
          path: 'dashboard',
          component: Dashboard
        },
        {
          path: 'products',
          component: ProductsAdmin
        }
      ]
    }
  ],
})

router.beforeEach((to, from, next) =>{
  if (to?.meta?.auth){
    const token = {
      isAuth: true
    }
    if(token.isAuth){
      next()
      return
    } else {
      next('/')
      return
    }
  } else {
    next()
    return
  }
})

export default router
