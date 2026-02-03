import { useEffect, useState } from 'react';
import i18n from '../lib/i18n';
import { useAuthStore } from '../lib/store';

// This hook forces a re-render when language changes
export function useTranslation() {
    // We can track the language in a local state to force re-renders
    const [locale, setLocale] = useState(i18n.locale);
    const { language } = useAuthStore(); // Assuming language is stored in auth store or we can create a separate store

    // Update effect
    useEffect(() => {
        // If language changes in store/global, update local state
        if (i18n.locale !== locale) {
            setLocale(i18n.locale);
        }

        // Subscribe to potential changes if i18n had a listener, 
        // but usually relying on a store subscription is better.
    }, [language]);

    return {
        t: (scope: string, options?: any) => i18n.t(scope, options),
        locale: i18n.locale,
        setLocale: (newLocale: string) => {
            i18n.locale = newLocale;
            setLocale(newLocale);
        }
    };
}
