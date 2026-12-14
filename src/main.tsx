import { render } from 'preact';
import '@fontsource/bricolage-grotesque/700.css';
import '@fontsource/bricolage-grotesque/800.css';
import '@fontsource/atkinson-hyperlegible-next/400.css';
import '@fontsource/atkinson-hyperlegible-next/700.css';
import '@fontsource/atkinson-hyperlegible-mono/400.css';
import '@fontsource/literata/400.css';
import '@fontsource/literata/400-italic.css';
import 'katex/dist/katex.min.css';
import './styles.css';
import { App } from './app';
import { wczytaj } from './store';

wczytaj().finally(() => render(<App />, document.getElementById('app')!));
