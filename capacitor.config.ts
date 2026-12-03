import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  // The Play Store package name. It can never change after the first upload.
  appId: 'com.diabragab.doodlechess',
  appName: 'Doodle Chess',
  webDir: 'dist',
  android: {
    backgroundColor: '#fbf5e4',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: false,
      backgroundColor: '#fbf5e4',
      showSpinner: false,
    },
  },
}

export default config
