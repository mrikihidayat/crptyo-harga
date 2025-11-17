import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'Bitcoin UT',
  webDir: 'dist',

  assets: {
    icon: {
      sources: [
        { 
          src: 'resources/icon.png', 
          platform: 'android' 
        } 
      ]
    }
  }
};

export default config;