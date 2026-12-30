import { useEffect, useState } from 'react';

interface NetworkInformation {
  saveData?: boolean;
}

export function useCanRender3D(reducedMotion: boolean): boolean {
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setCanRender(false);
      return;
    }

    const checkCapability = () => {
      const isDesktopWidth = window.innerWidth >= 768;
      const isTouchOnly = window.matchMedia('(pointer: coarse)').matches && window.innerWidth < 1024;
      const cores = navigator.hardwareConcurrency ?? 4;
      const navConn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
      const saveData = Boolean(navConn?.saveData);

      if (!isDesktopWidth || isTouchOnly || cores < 4 || saveData) {
        setCanRender(false);
        return;
      }

      try {
        const canvas = document.createElement('canvas');
        const gl =
          canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
          canvas.getContext('webgl', { powerPreference: 'low-power' });
        setCanRender(Boolean(gl));
      } catch {
        setCanRender(false);
      }
    };

    checkCapability();
    window.addEventListener('resize', checkCapability, { passive: true });
    return () => window.removeEventListener('resize', checkCapability);
  }, [reducedMotion]);

  return canRender;
}