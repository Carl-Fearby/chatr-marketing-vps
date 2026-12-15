'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import s from './SiteNav.module.css';
import AuthPanel from '@/components/panels/AuthPanel/AuthPanel';
import { clearAuth, getAuthToken, getStoredUser, type StoredUser } from '@/lib/auth';
import { getAppBaseUrl, redirectToApp } from '@/lib/authHandoff';

type MenuBounds = { headerBottom: number; left: number; right: number; bottom: number };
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

export default function SiteNav() {
  const frame = useRef<HTMLIFrameElement>(null);
  const headerUserRef = useRef<HeaderUser | undefined>(undefined);
  const [menuBounds, setMenuBounds] = useState<MenuBounds | null>(null);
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

      if (data?.source === 'chatr-glass-nav') {
        const bounds = data.bounds as MenuBounds | undefined;
        setMenuBounds(
          data.expanded && bounds &&
            [bounds.headerBottom, bounds.left, bounds.right, bounds.bottom].every(Number.isFinite)
            ? bounds
            : null
        );
        return;
      }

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

  const headerBottom = Math.ceil(menuBounds?.headerBottom ?? 0);
  const left = Math.max(0, Math.floor((menuBounds?.left ?? 0) - 24));
  const right = Math.ceil((menuBounds?.right ?? 0) + 24);
  const bottom = Math.ceil((menuBounds?.bottom ?? 0) + 24);

  return <>
    <a href="#main-content" className={s.skipLink}>Skip to content</a>
    <iframe
      ref={frame}
      src="/glass-template/index.html?header=1"
      title="Chatr navigation"
      className={`${s.originalHeader} ${menuBounds ? s.originalHeaderExpanded : ''}`}
      onLoad={() => {
        if (headerUserRef.current !== undefined) postAuthState(headerUserRef.current);
      }}
      style={menuBounds ? {
        height: bottom,
        clipPath: `polygon(0 0, 100% 0, 100% ${headerBottom}px, ${right}px ${headerBottom}px, ${right}px ${bottom}px, ${left}px ${bottom}px, ${left}px ${headerBottom}px, 0 ${headerBottom}px)`,
      } : undefined}
    />
    <AuthPanel
      isOpen={authOpen}
      onClose={() => setAuthOpen(false)}
      initialView={authView}
    />
  </>;
}
