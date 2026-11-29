/*
 * Build entry of the package (vite.lib.config.ts): the public API plus the global styles,
 * which end up in dist/styles.css. Apps import that file themselves: `import 'myralios-ui/styles.css'`.
 */
import './styles/styles.css';

export * from './index';
