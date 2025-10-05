<script setup>
import { ref, onMounted } from 'vue'
import { Form, Field, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'
import { useRouter } from 'vue-router'
import api from '../composables/useApi'

const router = useRouter()

const mensaje = ref('')
const ciudades = ref([])

const ciudadSchema = yup.object({
  nombre: yup.string().required('El nombre de la ciudad es obligatorio')
})

async function cargarCiudades() {
  try {
    const { data } = await api.get('/ciudades')
    ciudades.value = data
  } catch (err) {
    console.error('Error al obtener ciudades:', err)
  }
}

async function guardarCiudad(values, { resetForm }) {
  try {
    await api.post('/ciudades', values)

    mensaje.value = 'Ciudad guardada correctamente '
    resetForm()

    await cargarCiudades()
  } catch (error) {
    console.error('Error al crear la ciudad:', error)
    mensaje.value = 'Hubo un error al crear la ciudad'
  }
  setTimeout(() => {
    mensaje.value = ''
  }, 3000)
}

async function eliminarCiudad(id) {
  const confirmado = confirm('¿Estás seguro de que querés eliminar esta ciudad?')
  if (!confirmado) return

  try {
    await api.delete(`/ciudades/${id}`)
    ciudades.value = ciudades.value.filter(c => c.id !== id)
  } catch (error) {
    console.error('Error al eliminar ciudad:', error)
    alert('No se pudo eliminar la ciudad.')
  }
}

function editarCiudad(ciudad) {
  router.push({ name: 'updateCiudad', params: { id: ciudad.id } })
}

onMounted(() => {
  cargarCiudades()
})
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-4">Gestión de Ciudades</h2>

    <div v-if="mensaje" class="alert alert-info text-center">
      {{ mensaje }}
    </div>

    <div class="card p-4 mb-4 shadow-sm">
      <Form :validation-schema="ciudadSchema" @submit="guardarCiudad">
        <div class="mb-3">
          <label for="nombre" class="form-label">Nombre de la ciudad</label>
          <Field id="nombre" name="nombre" class="form-control" placeholder="Ingrese el nombre de la ciudad" />
          <ErrorMessage name="nombre" class="text-danger small" />
        </div>

        <button type="submit" class="btn btn-success">Guardar</button>
      </Form>
    </div>

    <h3>Ciudades Registradas</h3>
    <table v-if="ciudades.length" class="table table-striped table-bordered mt-3">
      <thead class="table-dark">
        <tr>
          <th>Nombre</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="ciudad in ciudades" :key="ciudad.id">
          <td>{{ ciudad.nombre }}</td>
          <td>
            <button @click="editarCiudad(ciudad)" class="btn btn-warning btn-sm me-2">Editar</button>
            <button @click="eliminarCiudad(ciudad.id)" class="btn btn-danger btn-sm">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else class="text-muted">No hay ciudades registradas todavía.</p>

  </div>
</template>
