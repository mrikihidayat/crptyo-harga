import axios from 'axios';

export interface CryptoCoin {
  rank: number;
  name: string;
  symbol: string;
  price_usd: string;
}

interface ApiResponse {
  data: CryptoCoin[];
  info: unknown;
}

const API_URL = 'https://api.coinlore.net/api/tickers/'; 

export async function fetchCryptocurrencies(): Promise<CryptoCoin[]> {
  try {
    const response = await axios.get<ApiResponse>(API_URL);
    
    return response.data.data.map(coin => ({
      rank: coin.rank,
      name: coin.name,
      symbol: coin.symbol,
      price_usd: coin.price_usd, 
    }));
  } catch (error) {
    console.error("Error fetching cryptocurrency data:", error);
    throw new Error("Gagal mengambil data cryptocurrency. Periksa koneksi atau API.");
  }
}