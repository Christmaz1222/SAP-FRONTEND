<template>
  <div class="sidebar-container">
    <div class="logo">
      <h3>Mi Dashboard</h3>
    </div>
    <nav>
      <ul>
        <li v-for="link in navLinks" :key="link.name">
          <router-link :to="{ name: link.route }">
            {{ link.name }}
          </router-link>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup lang="ts">
// Definimos nuestros enlaces de navegación como un array de objetos.
// Esto hace que sea muy fácil añadir o quitar enlaces en el futuro.
const navLinks = [
  const navLinks = [
  { name: 'Principal', route: 'dashboard' },
  { name: 'Migración', route: 'migracion' },
  { name: 'Boletas', route: 'boletas' }, // <-- Nuevo enlace
  { name: 'Certificaciones', route: 'certificaciones' }, // <-- Nuevo enlace
]
]
</script>

<style scoped>
.sidebar-container {
  display: flex;
  flex-direction: column;
}

.logo {
  padding: 10px 0;
  margin-bottom: 20px;
  text-align: center;
  border-bottom: 1px solid #4e6074;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li a {
  display: block;
  padding: 15px 20px;
  color: #bdc3c7; /* Color de texto gris claro */
  text-decoration: none;
  transition: background-color 0.3s;
}

li a:hover {
  background-color: #34495e; /* Color al pasar el ratón */
}

/* Esta es la clase que Vue Router añade automáticamente al enlace activo */
.router-link-active {
  background-color: #1abc9c; /* Color verde para el enlace activo */
  color: white;
  font-weight: bold;
}
</style>