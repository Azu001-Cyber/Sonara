
import Logo from "../ui/Logo";
import Button from "../ui/Button";
import { Link, useLocation} from "react-router";
import {Spin as Hamburger} from "hamburger-react";
import ChangeThemeButton from "../ui/ThemeButton";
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



const HeaderNav = () => {
    const location = useLocation()
    const [isOpen, setisOpen] = useState(false);

    const [theme, setTheme] = useState<Theme>(getInitialTheme)
    const isDark = theme === 'dark'

    // apply to the page and remember the choice
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        try {
        localStorage.setItem(STORAGE_KEY, theme)
        } catch {}
    }, [theme])

    function handle(){
        setTheme(isDark ? 'light' : 'dark')
        setisOpen(false)
    }

    return(
        <>
            <header className="flex items-center justify-between w-full max-w-full border-b border-line h-20 px-10 sticky top-0 z-1000 blur-navbar">
                <Logo/>

                {/* Desktop */}
                <div className="hidden md:flex w-full md:items-center">
                    <nav className="mx-auto">
                        <ul className="flex gap-lg mx-auto text-muted">
                            <li className="nav-item">
                                <Link to={'/'} className={`nav-link ${location.pathname === '/' ? 'text-text' : 'text-muted'}`}>HOME</Link>
                            </li> 
                            <li className="nav-item">
                                <Link to={'/about'} className={`nav-link ${location.pathname === '/about' ? 'text-text' : 'text-muted'}`}>ABOUT</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/pricing'} className={`nav-link ${location.pathname === '/pricing' ? 'text-text' : 'text-muted'}`} >PRICING</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/support'} className={`nav-link ${location.pathname === '/support' ? 'text-text' : 'text-muted'}`} >SUPPORT</Link>
                            </li>
                        </ul>
                    </nav>
                    <div className="flex space-x-10 items-center">
                        <ChangeThemeButton onEvent={handle} theme={isDark}/>
                        <Button to={'/waitlist'} label={'Join the waitlist'} className={'pri-btn text-wrap'}/>
                    </div>
                </div>

                <div className="md:hidden hamburger" aria-label="Toggle menu">
                    <Hamburger toggle={setisOpen} toggled={isOpen}/>
                </div>



                {/* Mobile */}
                {isOpen && (
                        <nav className="md:hidden gap-xl px-10 py-10 flex flex-col absolute top-20 left-0 w-full blur-navbar bg-raised border-b border-line">
                            <ul className="flex flex-col gap-lg">
                                <li className="nav-item">
                                    <Link 
                                    to={'/'} 
                                    className={`nav-link ${location.pathname === '/' ? 'text-text' : 'text-muted'}`}
                                    onClick={ () => setisOpen(false)}>HOME</Link>
                                </li> 
                                <li className="nav-item">
                                    <Link 
                                    to={'/about'} 
                                    className={`nav-link ${location.pathname === '/about' ? 'text-text' : 'text-muted'}`} 
                                    onClick={() => setisOpen(false)}>ABOUT</Link>
                                </li>
                                <li className="nav-item">
                                    <Link 
                                    to={'/pricing'} 
                                    className={`nav-link ${location.pathname === '/pricing' ? 'text-text' : 'text-muted'}`}  
                                    onClick={() => setisOpen(false)}>PRICING</Link>
                                </li>
                                <li className="nav-item">
                                    <Link 
                                    to={'/support'} 
                                    className={`nav-link ${location.pathname === '/support' ? 'text-text' : 'text-muted'}`} 
                                    onClick={() => setisOpen(false)}>SUPPORT</Link>
                                </li>
                            </ul>
                            <div className="flex flex-col space-y-10">
                                <ChangeThemeButton onEvent={handle} theme={isDark}/>
                                <Button 
                                to={'/waitlist'} 
                                label={'Join the waitlist'} 
                                className={'pri-btn text-wrap'} onEvent={() => setisOpen(false)}/> 
                            </div>
                        </nav>
                )}
            </header>
        </>
    )
}


export default HeaderNav;