import Inicio from '../pages/HomePage.vue'
import Pecho from '../pages/PechoPage.vue'
import Espalda from '../pages/EspaldaPage.vue'
import Hombros from '../pages/HombroPage.vue'
import Pierna from '../pages/PiernaPage.vue'

const routes = [
  {
    path: '/',
    // Esto carga el layout contenedor que Quasar exige
    component: () => import('layouts/MainLayout.vue'), 
    children: [
      { path: '', component: Inicio },
      { path: 'pecho', component: Pecho },
      { path: 'espalda', component: Espalda },
      { path: 'hombros', component: Hombros },
      { path: 'pierna', component: Pierna }
    ]
  }
]

export default routes