import { render } from 'preact';
import '@trace/ui/styles.css';
import './app.css';
import { App } from './app';

render(<App />, document.getElementById('app')!);
