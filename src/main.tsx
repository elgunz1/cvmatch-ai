import React from 'react';
import { createRoot } from 'react-dom/client';
import Account from './Account';
import App from './App';
import './styles.css';
import './theme.css';
import './premium-ui.css';
import './design-system-2026.css';

const staticDemo = ['pages', 'netlify'].includes(import.meta.env.MODE);
const screen = staticDemo ? <><p role="note" style={{margin:0,padding:'10px 16px',textAlign:'center'}}>Demo rejimi: qeydiyyat tələb olunmur. Qaralaman yalnız bu brauzerdə saxlanılır.</p><App userId="pages-demo" staticDemo/></> : <Account/>;
createRoot(document.getElementById('root')!).render(<React.StrictMode>{screen}</React.StrictMode>);
