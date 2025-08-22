<template>
  <div class="app-layout">
    <aside class="sidebar">
      <p>Sidebar</p>
    </aside>

    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import Sidebar from '../components/Sidebar.vue';
</script>

<style scoped>
.app-layout {
  display: flex;
  height: 100vh; /* Ocupa toda la altura de la pantalla */
  background-color: #f4f7f6; /* Un color de fondo suave */
}

.sidebar {
  width: 250px;
  background-color: #2c3e50; /* Un color oscuro para el sidebar */
  color: white;
  padding: 20px;
  flex-shrink: 0; /* Evita que el sidebar se encoja */
}

.main-content {
  flex-grow: 1; /* Ocupa todo el espacio restante */
  padding: 30px;
  overflow-y: auto; /* Permite scroll si el contenido es muy largo */
}
</style>