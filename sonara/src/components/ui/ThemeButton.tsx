
import {Sun, Moon} from 'lucide-react'

interface ThemeButtonProps{
    onEvent?: () => void;
    theme: boolean;
}

const ChangeThemeButton = ({onEvent, theme}:ThemeButtonProps) => {
    const isDark = theme

    return(
        <>
            <button
                type="button"
                onClick={onEvent}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="size-10 grid place-items-center rounded-full border border-line shadow-text shadow-xs"
                >
                {!isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
        </>
    )
}

export default ChangeThemeButton;