<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Form, Field, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'
import api from '../../composables/useApi'

const router = useRouter()
const route = useRoute()
const mensajeExito = ref('')

const ciudad = ref({
  nombre: ''
})

const ciudadSchema = yup.object({
  nombre: yup.string().required('El nombre de la ciudad es obligatorio')
})

onMounted(async () => {
  try {
    const { data } = await api.get(`/ciudades/${route.params.id}`)
    ciudad.value = data
  } catch (error) {
    console.error('Error al cargar la ciudad:', error)
    mensajeExito.value = 'No se pudo cargar la ciudad'
  }
})

const guardarCambios = async (values) => {
  try {
    await api.put(`/ciudades/${route.params.id}`, values)
    mensajeExito.value = 'Ciudad actualizada correctamente'
    setTimeout(() => router.push('/ciudades'), 1500)
  } catch (error) {
    console.error('Error al actualizar la ciudad:', error)
    mensajeExito.value = 'Hubo un error al actualizar la ciudad'
  }
}
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-4">Editar Ciudad</h2>

    <div v-if="mensajeExito" class="alert" :class="mensajeExito.includes('❌') ? 'alert-danger' : 'alert-success'">
      {{ mensajeExito }}
    </div>

    <div class="card p-4 shadow-sm">
      <Form :validation-schema="ciudadSchema" :initial-values="ciudad" @submit="guardarCambios">
        <div class="mb-3">
          <label for="nombre" class="form-label">Nombre de la ciudad</label>
          <Field id="nombre" name="nombre" class="form-control" />
          <ErrorMessage name="nombre" class="text-danger small" />
        </div>

        <button type="submit" class="btn btn-primary w-100">
          Actualizar Ciudad
        </button>
      </Form>
    </div>

    <router-link to="/ciudades" class="btn btn-link mt-3 d-block">
      Volver al listado de ciudades
    </router-link>
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
}
</style>
