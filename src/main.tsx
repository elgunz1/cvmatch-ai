import React from 'react';
import { createRoot } from 'react-dom/client';
import Account from './Account';
import {netlifyLoginUrl} from './hostIdentity';
import './account.css';
import './styles.css';
import './theme.css';
import './premium-ui.css';
import './design-system-2026.css';

const isPages=import.meta.env.MODE==='pages';
const screen=isPages
  ? <main className="account-shell auth-layout">
      <section className="account-intro"><span className="eyebrow">CTRL+CONNECT</span><h1>CVMatch AI</h1><p>CV və karyera alətlərindən istifadə etmək üçün hesabınıza daxil olun.</p></section>
      <section className="work-card account-form"><h2>CVMatch AI hesabı</h2><p className="account-muted">Qeydiyyat və giriş rəsmi Netlify tətbiqində açılır.</p><a className="btn primary" href={netlifyLoginUrl}>Daxil ol</a><a className="text-button" href={netlifyLoginUrl+'#/register'}>Hesab yarat</a></section>
    </main>
  : <Account/>;
createRoot(document.getElementById('root')!).render(<React.StrictMode>{screen}</React.StrictMode>);
