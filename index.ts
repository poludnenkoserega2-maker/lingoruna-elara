import { registerRootComponent } from 'expo';

import App from './App';

// Keep the browser preview identical to a full-height mobile canvas.
if (typeof document !== 'undefined') {
  document.documentElement.style.height = '100%';
  document.documentElement.style.backgroundColor = '#06091C';
  document.body.style.height = '100%';
  document.body.style.margin = '0';
  document.body.style.backgroundColor = '#06091C';
  const root = document.getElementById('root');
  if (root) root.style.height = '100%';
}

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
