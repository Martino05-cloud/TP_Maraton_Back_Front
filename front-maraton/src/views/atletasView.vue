<script setup>
import { ref, onMounted } from 'vue'
import { Form, Field, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'
import { useRouter } from 'vue-router'
import api from '../composables/useApi'

const router = useRouter()

const mensaje = ref('')
const ciudades = ref([])
const atletas = ref([])

async function cargarCiudades() {
  try {
    const { data } = await api.get('/ciudades')
    ciudades.value = data
  } catch (error) {
    console.error('Error al cargar ciudades:', error)
  }
}

async function cargarAtletas() {
  try {
    const { data } = await api.get('/atletas')
    atletas.value = data
  } catch (error) {
    console.error('Error al cargar atletas:', error)
  }
}

onMounted(async () => {
  await cargarCiudades()
  await cargarAtletas()
})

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

async function guardarAtleta(values, { resetForm }) {
  try {
    await api.post('/atletas', values)
    mensaje.value = 'Atleta creado correctamente'
    resetForm()
    await cargarAtletas()
  } catch (error) {
    console.error('Error al crear el atleta:', error)
    mensaje.value = 'Hubo un error al crear el atleta'
  }
  setTimeout(() => {
    mensaje.value = ''
  }, 3000)
}

async function eliminarAtleta(id) {
  const confirmado = confirm('¿Estás seguro de que querés eliminar este atleta?')
  if (!confirmado) return

  try {
    await api.delete(`/atletas/${id}`)
    atletas.value = atletas.value.filter(a => a.id !== id)
  } catch (error) {
    console.error('Error al eliminar atleta:', error)
    alert('No se pudo eliminar el atleta.')
  }
}

function updateAtleta(atleta) {
  router.push({ name: 'updateAtleta', params: { id: atleta.id } })
}
</script>

<template>
  <div class="container mt-4">
    <h2>Crear Atleta</h2>

    <div v-if="mensaje" class="alert alert-info text-center">
      {{ mensaje }}
    </div>

    <div class="card p-4 mb-4 shadow-sm">
      <Form :validation-schema="atletaSchema" @submit="guardarAtleta">
        <div class="mb-3">
          <label for="dni" class="form-label">DNI</label>
          <Field id="dni" name="dni" type="number" class="form-control" />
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

        <button type="submit" class="btn btn-success">Guardar</button>
      </Form>
    </div>

    <!-- Listado -->
    <h3>Atletas Registrados</h3>
    <table v-if="atletas.length" class="table table-striped table-bordered mt-3">
      <thead class="table-dark">
        <tr>
          <th>DNI</th>
          <th>Nombre</th>
          <th>Tiempo</th>
          <th>Posición</th>
          <th>Ciudad</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="atleta in atletas" :key="atleta.id">
          <td>{{ atleta.dni }}</td>
          <td>{{ atleta.nombre }}</td>
          <td>{{ atleta.tiempo }}</td>
          <td>{{ atleta.posicion }}</td>
          <td>{{ atleta.ciudad?.nombre || '' }}</td>
          <td>
            <button @click="updateAtleta(atleta)" class="btn btn-warning btn-sm me-2">Editar</button>
            <button @click="eliminarAtleta(atleta.id)" class="btn btn-danger btn-sm">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else class="text-muted">No hay atletas registrados todavía.</p>
  </div>
</template>
