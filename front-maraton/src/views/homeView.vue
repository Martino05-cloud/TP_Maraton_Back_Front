<script setup>
</script>

<template>
  <div class="container">
    <div class="overlay"></div>
    <h2 class="titulo-principal">
      ¿Qué desea realizar?
    </h2>

    <div class="caja">
      <router-link class="boton" to="/ciudades">Registrar una ciudad</router-link>
      <router-link class="boton" to="/atletas">Registrar un atleta</router-link>
    </div>
  </div>
</template>

<style scoped>
.container {
  position: relative;
  text-align: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-image: url("@/assets/correr.jpg.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: #fff;
  z-index: 1;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 1;
}

.titulo-principal {
  position: relative;
  z-index: 2;
  font-size: 2.5rem;
  margin-bottom: 20px;
}

.caja {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 15px;
  justify-content: center;
}

.boton {
  display: block;
  padding: 12px 20px;
  background-color: #6f82d3;
  color: #fff;
  font-weight: bold;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.boton:hover {
  background-color: #66cc66;
}
</style>
