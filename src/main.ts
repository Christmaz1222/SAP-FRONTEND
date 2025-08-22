import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 1. Importa Vuestic UI y sus estilos
import { createVuestic } from 'vuestic-ui'
import 'vuestic-ui/css'

// 2. Importa los estilos de los iconos
import 'material-design-icons-iconfont/dist/material-design-icons.min.css'

// (Opcional) Importa tus estilos globales si los tienes
import './style.css'

const app = createApp(App)

app.use(router)

// 3. Dile a la aplicación que use Vuestic UI
app.use(createVuestic())

app.mount('#app')