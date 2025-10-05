<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Form, Field, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'
import api from '../../composables/useApi'

const route = useRoute()
const router = useRouter()

const atleta = ref(null)
const ciudades = ref([])
const mensaje = ref('')

const atletaSchema = yup.object({
  dni: yup
    .number()
    .required('El DNI es obligatorio')
    .typeError('Debe ingresar un número válido'),
  nombre: yup.string().required('El nombre es obligatorio'),
  tiempo: yup
    .string()
    .required('El tiempo es obligatorio')
    .matches(/^\d+h \d+m \d+s$/, 'Formato: "2h 07m 30s"'),
  posicion: yup
    .number()
    .required('La posición es obligatoria')
    .typeError('Debe ser un número válido')
    .positive()
    .integer(),
  ciudadId: yup
    .number()
    .required('Debe seleccionar una ciudad')
    .typeError('Debe seleccionar una ciudad válida'),
})

async function cargarCiudades() {
  try {
    const { data } = await api.get('/ciudades')
    ciudades.value = data
  } catch (error) {
    console.error('Error al cargar ciudades:', error)
  }
}

async function cargarAtleta() {
  try {
    const id = route.params.id
    const { data } = await api.get(`/atletas/${id}`)
    atleta.value = data
  } catch (error) {
    console.error('Error al cargar atleta:', error)
    alert('No se pudo cargar el atleta.')
    router.push({ name: 'Atletas' })
  }
}

async function actualizarAtleta(values) {
  try {
    const id = route.params.id
    await api.put(`/atletas/${id}`, values)
    mensaje.value = 'Atleta actualizado correctamente'

    setTimeout(() => {
      router.push({ name: 'atletasView' })
    }, 2000)
  } catch (error) {
    console.error('Error al actualizar atleta:', error)
    mensaje.value = 'No se pudo actualizar el atleta'
  }
}

function cancelarEdicion() {
  router.push({ name: 'atletasView' })
}

onMounted(async () => {
  await cargarCiudades()
  await cargarAtleta()
})
</script>

<template>
  <div class="container mt-4">
    <h2>Editar Atleta</h2>

    <div v-if="mensaje" class="alert alert-info text-center">{{ mensaje }}</div>

    <div v-if="atleta" class="card p-4 shadow-sm">
      <Form :validation-schema="atletaSchema" :initial-values="{
        dni: atleta.dni,
        nombre: atleta.nombre,
        tiempo: atleta.tiempo,
        posicion: atleta.posicion,
        ciudadId: atleta.ciudad?.id || atleta.ciudadId,
      }" @submit="actualizarAtleta">
        <div class="mb-3">
          <label for="dni" class="form-label">DNI</label>
          <Field id="dni" name="dni" type="number" class="form-control" disabled />
          <ErrorMessage name="dni" class="text-danger small" />
        </div>

        <div class="mb-3">
          <label for="nombre" class="form-label">Nombre</label>
          <Field id="nombre" name="nombre" class="form-control" />
          <ErrorMessage name="nombre" class="text-danger small" />
        </div>

        <div class="mb-3">
          <label for="tiempo" class="form-label">Tiempo</label>
          <Field id="tiempo" name="tiempo" placeholder='Ej: "2h 07m 30s"' class="form-control" />
          <ErrorMessage name="tiempo" class="text-danger small" />
        </div>

        <div class="mb-3">
          <label for="posicion" class="form-label">Posición</label>
          <Field id="posicion" name="posicion" type="number" class="form-control" />
          <ErrorMessage name="posicion" class="text-danger small" />
        </div>

        <div class="mb-3">
          <label for="ciudadId" class="form-label">Ciudad</label>
          <Field as="select" id="ciudadId" name="ciudadId" class="form-select">
            <option value="">Seleccione una ciudad</option>
            <option v-for="ciudad in ciudades" :key="ciudad.id" :value="ciudad.id">
              {{ ciudad.nombre }}
            </option>
          </Field>
          <ErrorMessage name="ciudadId" class="text-danger small" />
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-success">Actualizar</button>
          <button type="button" @click="cancelarEdicion" class="btn btn-secondary">
            Cancelar
          </button>
        </div>
      </Form>
    </div>

    <div v-else class="text-center mt-5">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-2">Cargando datos del atleta...</p>
    </div>
  </div>
</template>
