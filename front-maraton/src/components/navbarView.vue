<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-sm">
    <div class="container-fluid">

      <RouterLink class="navbar-brand fw-bold" to="/">🏃 Gestión Deportiva</RouterLink>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
        <ul class="navbar-nav">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/ciudades">🌆 Ciudades</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/atletas">🏅 Atletas</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar-brand {
  font-size: 1.4rem;
}

.nav-link {
  font-size: 1.1rem;
  transition: color 0.2s ease;
}

.nav-link:hover {
  color: #1abc9c !important;
}
</style>
