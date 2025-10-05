<script>
import NavbarVue from '../src/components/navbarView.vue'

export default {
  name: 'App',
  components: {
    NavbarVue
  }
}
</script>

<template>
  <div id="app">
    <NavbarVue />
    <router-view />
  </div>
</template>

<style>
body {
  margin: 0;
  background-color: #f0f0f0;
}

#app {
  padding-top: 30px;
}
</style>
