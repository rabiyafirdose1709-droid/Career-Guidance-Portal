import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

/**
 * MobileAppBridge
 *
 * Enhances the React app when running inside the native Android (Capacitor) shell:
 * - Styles the Android status bar to match the blue/white/purple header.
 * - Hides the native splash screen cleanly once the app renders.
 * - Hooks the Android hardware Back button to navigate back through app screens
 *   instead of immediately closing the app (exits only from the Home screen).
 *
 * On regular web browsers, this component does nothing and adds zero overhead.
 */
export function MobileAppBridge() {
  const navigate = useNavigate();
  const location = useLocation();
  const pathnameRef = useRef(location.pathname);

  useEffect(() => {
    pathnameRef.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    // Match status bar icons with the light navigation bar
    StatusBar.setStyle({ style: Style.Light }).catch(() => {});
    StatusBar.setBackgroundColor({ color: '#ffffff' }).catch(() => {});

    // Ensure splash screen closes once React has mounted
    SplashScreen.hide().catch(() => {});

    let listenerHandle;
    CapApp.addListener('backButton', ({ canGoBack }) => {
      if (pathnameRef.current === '/') {
        CapApp.exitApp();
      } else if (canGoBack && window.history.length > 1) {
        navigate(-1);
      } else {
        navigate('/', { replace: true });
      }
    }).then((handle) => {
      listenerHandle = handle;
    });

    return () => {
      if (listenerHandle && typeof listenerHandle.remove === 'function') {
        listenerHandle.remove();
      }
    };
  }, [navigate]);

  return null;
}
