import { useEffect, useCallback, useState } from 'react';
import { TILEDESK_CONFIG } from '@/data/botCatalog';

declare global {
  interface Window {
    Tiledesk: (action: string, params?: Record<string, unknown>) => void;
    tiledeskSettings: Record<string, unknown>;
  }
}

export function useTiledesk() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentBotId, setCurrentBotId] = useState<string | null>(null);

  useEffect(() => {
    // Set up Tiledesk settings
    window.tiledeskSettings = {
      projectid: TILEDESK_CONFIG.projectId,
      preChatForm: false,
      align: 'right',
      marginX: '20px',
      marginY: '20px',
      calloutTimer: -1,
      autoStart: false,
      persistence: 'local',
      showWidgetNameInConversation: true
    };

    // Load widget script if not already loaded
    if (!document.getElementById('tiledesk-widget-script')) {
      const script = document.createElement('script');
      script.id = 'tiledesk-widget-script';
      script.type = 'text/javascript';
      script.async = true;
      script.src = TILEDESK_CONFIG.widgetUrl;
      script.onload = () => setIsLoaded(true);
      document.body.appendChild(script);
    } else {
      setIsLoaded(true);
    }

    return () => {
      // Cleanup: hide widget when component unmounts
      if (window.Tiledesk) {
        window.Tiledesk('hide');
      }
    };
  }, []);

  const switchBot = useCallback((departmentId: string) => {
    if (!window.Tiledesk) {
      console.warn('Tiledesk widget not loaded yet');
      return;
    }

    setCurrentBotId(departmentId);

    // End any existing conversation
    window.Tiledesk('endConversation');

    // Set new department and reinitialize
    setTimeout(() => {
      window.Tiledesk('setParameter', { key: 'departmentID', value: departmentId });
      window.Tiledesk('reInit');
      setTimeout(() => {
        window.Tiledesk('open');
      }, 300);
    }, 200);
  }, []);

  const openWidget = useCallback(() => {
    if (window.Tiledesk) {
      window.Tiledesk('open');
    }
  }, []);

  const closeWidget = useCallback(() => {
    if (window.Tiledesk) {
      window.Tiledesk('close');
    }
  }, []);

  const hideWidget = useCallback(() => {
    if (window.Tiledesk) {
      window.Tiledesk('hide');
    }
  }, []);

  const showWidget = useCallback(() => {
    if (window.Tiledesk) {
      window.Tiledesk('show');
    }
  }, []);

  return {
    isLoaded,
    currentBotId,
    switchBot,
    openWidget,
    closeWidget,
    hideWidget,
    showWidget
  };
}
