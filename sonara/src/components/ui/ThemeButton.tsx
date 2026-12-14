
import {Sun, Moon} from 'lucide-react'
import { useState, useEffect } from 'react'

type Theme = 'light' | 'dark';
const STORAGE_KEY = 'sonara-theme';

function getInitialTheme():Theme{
    try{
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return saved
    } catch {}
    return 'light'
}
const ChangeThemeButton = () => {
    const [theme, setTheme] = useState<Theme>(getInitialTheme)
    const isDark = theme === 'dark'

    // apply to the page and remember the choice
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        try {
        localStorage.setItem(STORAGE_KEY, theme)
        } catch {}
    }, [theme])

    return(
        <>
            <button
                type="button"
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="size-10 grid place-items-center rounded-full border border-line shadow-text shadow-xs"
                >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
        </>
    )
}

export default ChangeThemeButton;