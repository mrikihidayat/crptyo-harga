<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="gradient-toolbar">
        
        <ion-buttons slot="start">
          <ion-icon name="logo-bitcoin" class="header-icon"></ion-icon>
        </ion-buttons>

        <ion-title class="header-title">
          Crypto Tracker
        </ion-title>
        
        <ion-buttons slot="end">
          <ion-icon name="trending-up-outline" class="header-icon"></ion-icon>
        </ion-buttons>

      </ion-toolbar>
    </ion-header>
    
    <ion-content :fullscreen="true">
      <div class="main-container">
        
        <div class="refresh-button-container">
          <ion-button 
            @click="handleRefresh" 
            :disabled="isLoading" 
            class="refresh-button"
          >
            {{ isLoading ? 'Merefresh Data...' : hasLoadedOnce ? 'Refresh' : 'Refresh' }}
          </ion-button>
        </div>

        <div v-if="!hasLoadedOnce && !isLoading" class="initial-state">
          <div class="initial-content">
            <ion-icon name="analytics-outline" class="initial-icon"></ion-icon>
            <h2>Selamat Datang di Crypto Tracker</h2>
            <p>Klik tombol "Refresh" untuk melihat harga cryptocurrency terkini</p>
          </div>
        </div>

        <div v-if="isLoading" class="loading-container">
          <div class="loading-spinner">
            <div class="spinner-circle"></div>
            <div class="spinner-circle"></div>
            <div class="spinner-circle"></div>
          </div>
          <p class="loading-text">Mengambil data cryptocurrency...</p>
        </div>
        
        <div v-else-if="cryptos.length" class="crypto-list-container">
          <div 
            v-for="crypto in cryptos" 
            :key="crypto.rank" 
            class="crypto-item"
          >
            <div class="crypto-row header-row-style">
              <span class="col-rank rank-label">Rank</span>
              <span class="col-name crypto-name-label">{{ crypto.name }}</span>
              <span class="col-price usd-label text-left-force">USD</span>
            </div>
            
            <div class="crypto-row detail-row-style">
              <span class="col-rank rank-value">{{ crypto.rank }}</span>
              <span class="col-name crypto-symbol">{{ crypto.symbol }}</span>
              <span class="col-price price-value text-left-force">{{ formatPrice(crypto.price_usd) }}</span>
            </div>
          </div>
        </div>
        
        <div v-else-if="error" class="empty-state">
          <p>{{ error }}</p>
        </div>
      </div>
    </ion-content>

    <ion-footer class="crypto-footer">
      <div class="footer-content">
        <p class="footer-text">
          Data dari 
          <a href="https://api.coinlore.net/api/tickers/" target="_blank" class="footer-api-link">
            CoinLore API
          </a>
        </p>
        <p class="footer-link">Dibuat oleh M.Riki Hidayat - 044713922</p>
      </div>
    </ion-footer>
    
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
  IonButton, IonFooter, IonIcon, IonButtons
} from '@ionic/vue';
import { fetchCryptocurrencies, type CryptoCoin } from '@/services/CryptoService';
import { getCurrentInstance } from 'vue';

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $swal: typeof import('sweetalert2').default;
  }
}

const appInstance = getCurrentInstance();
const $swal = appInstance?.appContext.config.globalProperties.$swal;

const cryptos = ref<CryptoCoin[]>([]);
const isLoading = ref(false);
const error = ref('');
const hasLoadedOnce = ref(false);

const loadData = async () => {
  isLoading.value = true;
  error.value = '';
  try {
    const data = await fetchCryptocurrencies();
    cryptos.value = data; 
    hasLoadedOnce.value = true;
  } catch (err) {
    if (err instanceof Error) {
        error.value = err.message;
    } else {
        error.value = 'Terjadi kesalahan tidak terduga saat memuat data.';
    }
    hasLoadedOnce.value = true;
  } finally {
    isLoading.value = false;
  }
};

const handleRefresh = async () => {
  await loadData();
  
  if ($swal && cryptos.value.length > 0) {
    $swal.fire({
      icon: 'success',
      title: 'Refresh Sukses!',
      text: `Memuat ${cryptos.value.length} data.`,
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    });
  }
};

const formatPrice = (price: string): string => {
  const num = parseFloat(price);
  if (isNaN(num)) return price;
  
  return new Intl.NumberFormat('en-US', { 
    minimumFractionDigits: 2,
    maximumFractionDigits: 6 
  }).format(num);
};
</script>

<style scoped>
.gradient-toolbar {
    --background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
    --color: #333;
    --padding-start: 0;
    --padding-end: 0;
}

.header-title {
    color: #333;
    font-weight: 600;
    text-align: center; 
}

.header-icon {
    color: #333;
    font-size: 24px;
    margin: 0 10px;
}

ion-content {
    --background: #FFFEF7;
}

.main-container {
    max-width: 500px; 
    margin: 0 auto;
    background-color: #FFFEF7;
    padding-bottom: 70px; 
}

.refresh-button-container {
  display: flex;
  justify-content: center;
  padding: 12px;
  background: #FFFEF7;
  border-bottom: 1px solid #e0e0e0; 
}

.refresh-button {
    --background: #007bff;
    --background-hover: #0056b3;
    --background-activated: #004494;
    --color: white;
    width: 150px;
    height: 40px;
    font-weight: 600;
    text-transform: none;
    --box-shadow: 0 2px 6px rgba(0, 123, 255, 0.3);
}

.initial-state {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    padding: 40px 20px;
}

.initial-content {
    text-align: center;
    max-width: 400px;
}

.initial-icon {
    font-size: 80px;
    color: #FFD700;
    margin-bottom: 20px;
}

.initial-content h2 {
    color: #333;
    margin-bottom: 12px;
    font-size: 1.5em;
}

.initial-content p {
    color: #666;
    font-size: 1em;
    line-height: 1.5;
}

.loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    padding: 40px 20px;
}

.loading-spinner {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
}

.spinner-circle {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
    animation: bounce 1.4s infinite ease-in-out both;
}

.spinner-circle:nth-child(1) {
    animation-delay: -0.32s;
}

.spinner-circle:nth-child(2) {
    animation-delay: -0.16s;
}

@keyframes bounce {
    0%, 80%, 100% { 
        transform: scale(0);
        opacity: 0.5;
    }
    40% { 
        transform: scale(1);
        opacity: 1;
    }
}

.loading-text {
    color: #666;
    font-size: 1em;
    font-weight: 500;
}

.crypto-list-container {
    border-top: 1px solid #D4AF37; 
    border-left: 1px solid #D4AF37;
    border-right: 1px solid #D4AF37;
    background-color: #FFFFE0;
    margin-bottom: 0px;
}

.crypto-item {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    background-color: #FFFFE0;
    border-bottom: 1px solid #D4AF37;
}

.crypto-row {
  display: flex;
  padding-left: 12px; 
  padding-right: 12px; 
  padding-top: 0;
  padding-bottom: 0;
  align-items: flex-start; 
  margin: 0;
}

.header-row-style {
  background-color: #FFFFE0; 
  color: #888; 
  font-weight: 500;
  font-size: 9px;
  line-height: 1.0; 
  padding-top: 1px;
  padding-bottom: 0px; 
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.detail-row-style {
  background-color: #FFFFE0; 
  color: #000;
  padding-top: 1px; 
  padding-bottom: 3px; 
  line-height: 1.0;
}

.col-rank {
    flex-basis: 10%; 
    min-width: 40px;
    flex-shrink: 0;
}
.col-name {
    flex-basis: 10%; 
    flex-grow: 1;
    padding-left: 5px; 
}
.col-price {
    flex-basis: 30%;
    flex-shrink: 0;
    text-align: left; 
}

.rank-value, .crypto-symbol, .price-value {
    font-weight: 700;
    font-size: 1.25em; 
    line-height: 1.1; 
    text-align: left !important;
    margin: 0; 
    padding: 0; 
}

.rank-label, .crypto-name-label, .usd-label {
    font-size: 0.7em; 
    color: #888;
    text-align: left !important;
    margin: 0;
    padding: 0;
    font-weight: 500;
}

.text-left-force {
    text-align: left !important;
}

.crypto-footer {
    background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
    padding: 0;
}

.footer-content {
    text-align: center;
    padding: 12px 20px;
}

.footer-text {
    color: #333;
    margin: 0 0 2px 0;
    font-size: 0.85em;
}

.footer-api-link {
    color: #333;
    font-weight: bold;
    text-decoration: none;
    transition: opacity 0.2s;
}

.footer-api-link:hover {
    opacity: 0.7;
}

.footer-link {
    color: rgba(51, 51, 51, 0.8);
    margin: 0;
    font-size: 0.8em;
    font-family: monospace;
}

.empty-state {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 300px;
    padding: 40px 20px;
    text-align: center;
    flex: 1; 
}

.empty-state p {
    color: #666;
    font-size: 1em;
}


@media (min-width: 500px) {
  .main-container {
    max-width: 800px; 
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    padding-bottom: 70px;
  }

  .rank-value, .crypto-symbol, .price-value {
    font-size: 1.8em;
  }
  .header-row-style {
    font-size: 12px;
  }
  
  .crypto-row {
    padding-left: 12px;
    padding-right: 12px;
  }
  
  .initial-icon {
    font-size: 100px;
  }
  
  .initial-content h2 {
    font-size: 1.8em;
  }
}
</style>