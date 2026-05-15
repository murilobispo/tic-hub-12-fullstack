<template>
	<main class="flex items-center justify-center w-screen h-screen">
		<form @submit="register" class="flex flex-col max-w-sm border p-8">
			<header>{{ 'Faça seu registro' }}</header>
			<label class="flex flex-col gap-2">
				Name
				<InputText v-model="form.name"/>
			</label>
			<label class="flex flex-col gap-2">
				Email
				<InputText v-model="form.email"/>
			</label class="flex flex-col gap-2">
			<label class="flex flex-col gap-2">
				Password
				<InputText v-model="form.password"/>
			</label>
			<label class="flex flex-col gap-2">
				confirmPassword
				<InputText v-model="form.confirmPassword"/>
			</label>
		</form>
	</main>
</template>
<script lang="ts">
	import { defineComponent } from 'vue'
	import RegisterForm from '@/model/register.model'
	import useVuelidate from '@vuelidate/core'
	import { required } from '@vuelidate/validators'
	export default defineComponent({
		data(){
			return {
				form: new RegisterForm()
			}
		},
		setup () {
			return {
				v$: useVuelidate()
			}
		},
		validators(){
			return {
				form:{
					name:{ required },
					email:{ required },
					password:{ required },
					confirmPassword:{ required },
				}
			}
		},
		methods:{
			register(){
				this.v$.$validate()
				if(this.v$.$invalid) return
			}
		}
	})
</script>