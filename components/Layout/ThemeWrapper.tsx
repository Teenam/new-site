'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/stores/themeStore';

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
    const { currentTheme } = useThemeStore();

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', currentTheme);
    }, [currentTheme]);

    return <>{children}</>;
}
