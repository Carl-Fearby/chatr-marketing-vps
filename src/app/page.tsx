'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import SiteFooter from '@/components/site/SiteFooter';
import AuthPanel from '@/components/panels/AuthPanel/AuthPanel';
import { clearAuth, getAuthToken, getStoredUser, type StoredUser } from '@/lib/auth';
import { getAppBaseUrl, redirectToApp } from '@/lib/authHandoff';

type AuthView = 'login' | 'register';
type HeaderUser = {
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
} | null;
type StoredUserWithProfile = StoredUser & {
  firstName?: string;
  lastName?: string;
  displayName?: string;
};

export default function HomePage() {
  const frame = useRef<HTMLIFrameElement>(null);
  const headerUserRef = useRef<HeaderUser | undefined>(undefined);
  const [height, setHeight] = useState(1050);
  const [authOpen, setAuthOpen] = useState(false);
  const [authView, setAuthView] = useState<AuthView>('login');

  const postAuthState = useCallback((user: HeaderUser) => {
    frame.current?.contentWindow?.postMessage(
      { source: 'chatr-glass-auth', type: 'state', user },
      window.location.origin
    );
  }, []);

  useEffect(() => {
    const syncAuth = () => {
      const token = getAuthToken();
      const stored = getStoredUser() as StoredUserWithProfile | null;
      const next: HeaderUser =
        token && stored
          ? {
              username: stored.username,
              email: stored.email,
              firstName: stored.firstName,
              lastName: stored.lastName,
              displayName: stored.displayName,
            }
          : null;
      headerUserRef.current = next;
      postAuthState(next);
    };

    syncAuth();
    window.addEventListener('storage', syncAuth);
    window.addEventListener('chatr:auth-changed', syncAuth);
    window.addEventListener('userLoggedIn', syncAuth);
    window.addEventListener('userLoggedOut', syncAuth);
    return () => {
      window.removeEventListener('storage', syncAuth);
      window.removeEventListener('chatr:auth-changed', syncAuth);
      window.removeEventListener('userLoggedIn', syncAuth);
      window.removeEventListener('userLoggedOut', syncAuth);
    };
  }, [postAuthState]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      const data = event.data;
      if (data?.source !== 'chatr-glass-auth') return;
      switch (data.action) {
        case 'login':
          setAuthView('login');
          setAuthOpen(true);
          break;
        case 'register':
          setAuthView('register');
          setAuthOpen(true);
          break;
        case 'open-app': {
          const token = getAuthToken();
          const stored = getStoredUser();
          if (token && stored) {
            redirectToApp(token, stored);
          } else {
            window.location.href = `${getAppBaseUrl()}/login`;
          }
          break;
        }
        case 'logout':
          clearAuth();
          headerUserRef.current = null;
          postAuthState(null);
          window.dispatchEvent(new Event('chatr:auth-changed'));
          break;
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [postAuthState]);

  useEffect(() => {
    const iframe = frame.current;
    if (!iframe) return;
    let observer: ResizeObserver | undefined;
    const resize = () => {
      const content = iframe.contentDocument;
      if (!content) return;
      const measure = () => setHeight(Math.ceil(content.body.getBoundingClientRect().height) + 2);
      measure();
      observer?.disconnect();
      observer = new ResizeObserver(measure);
      observer.observe(content.body);
    };
    iframe.addEventListener('load', resize);
    if (iframe.contentDocument?.readyState === 'complete') resize();
    return () => { iframe.removeEventListener('load', resize); observer?.disconnect(); };
  }, []);

  return <>
    <div className="glassTheme">
      <main id="main-content" style={{ background: '#020d21' }}>
        <iframe
          ref={frame}
          src="/glass-template/index.html"
          title="Chatr homepage"
          style={{ display: 'block', width: '100%', height, border: 0 }}
          onLoad={() => {
            if (headerUserRef.current !== undefined) postAuthState(headerUserRef.current);
          }}
        />
      </main>
      <SiteFooter />
    </div>
    <AuthPanel isOpen={authOpen} onClose={() => setAuthOpen(false)} initialView={authView} />
  </>;
}
