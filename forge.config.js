module.exports = {
  packagerConfig: {
    asar: true,
    executableName: 'brodeline',
    appBundleId: 'com.brodeline.app',
    extraResource: ['./LICENSE.md', './NOTICE'],
    extendInfo: {
      CFBundleDevelopmentRegion: 'fr',
      NSBluetoothAlwaysUsageDescription:
        'Brodeline utilise le Bluetooth pour piloter ta machine à broder.',
      NSBluetoothPeripheralUsageDescription:
        'Brodeline utilise le Bluetooth pour piloter ta machine à broder.',
    },
    icon: './public/icons/icon'
  },
  hooks: {
    // Signature locale (sans compte Apple) : evite l'erreur « application endommagee ».
    postPackage: async (_config, { platform, outputPaths }) => {
      if (platform !== 'darwin' || process.platform !== 'darwin') return;
      const { execFileSync } = require('child_process');
      for (const dir of outputPaths) {
        execFileSync('codesign', ['--force', '--deep', '--sign', '-', `${dir}/Brodeline.app`], { stdio: 'inherit' });
      }
    },
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'Brodeline',
        setupIcon: './public/icons/icon.ico'
      },
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['darwin'],
      config: {}
    },
    {
      name: '@electron-forge/maker-dmg',
      config: {
        icon: './public/icons/icon.icns'
      }
    },
    {
      name: '@electron-forge/maker-deb',
      config: {
        icon: './public/icons/256x256.png'
      },
    },
    {
      name: '@electron-forge/maker-rpm',
      config: {
        icon: './public/icons/256x256.png'
      },
    },
    {
      name: "@reforged/maker-appimage",
      config: {
        options: {
          categories: ["Robotics"],
          icon: "./public/icon.svg"
        }
      }
    }
  ],
  plugins: [
    {
      name: '@electron-forge/plugin-vite',
      config: {
        // `build` can specify multiple entry builds, which can be Main process, Preload scripts, Worker process, etc.
        // If you are familiar with Vite configuration, it will look really familiar.
        build: [
          {
            // `entry` is just an alias for `build.lib.entry` in the corresponding file of `config`.
            entry: 'electron/main.ts',
            config: 'vite.config.electron.mts',
            target: 'main',
          },
          {
            entry: 'electron/preload.ts',
            config: 'vite.config.electron.mts',
            target: 'preload',
          },
        ],
        renderer: [
          {
            name: 'main_window',
            config: 'vite.config.mts',
          },
        ],
      },
    },
  ],
};
