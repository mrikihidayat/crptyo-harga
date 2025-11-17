import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

import { IonicVue } from '@ionic/vue';
import Swal from 'sweetalert2'; 

import { defineCustomElements } from '@ionic/pwa-elements/loader'; 

import { addIcons } from 'ionicons';
import { 
    logoBitcoin, 
    trendingUpOutline, 
    analyticsOutline 
} from 'ionicons/icons'; 

addIcons({ 
    'logo-bitcoin': logoBitcoin, 
    'trending-up-outline': trendingUpOutline, 
    'analytics-outline': analyticsOutline 
});
import '@ionic/vue/css/core.css';

import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/typography.css';

import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/float-elements.css';
import '@ionic/vue/css/text-alignment.css';
import '@ionic/vue/css/text-transformation.css';
import '@ionic/vue/css/flex-utils.css';
import '@ionic/vue/css/display.css';

import '@ionic/vue/css/palettes/dark.system.css';

import './theme/variables.css';
import './theme/custom.css'; 

declare module '@ionic/pwa-elements/loader' {
  export function defineCustomElements(win: any, opts?: any): void;
}

const app = createApp(App)
  .use(IonicVue)
  .use(router);

app.config.globalProperties.$swal = Swal;

router.isReady().then(() => {
  app.mount('#app');
});