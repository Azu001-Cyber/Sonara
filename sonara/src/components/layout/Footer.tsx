
import {Link, useLocation} from "react-router";


const Footer = () => {
    const location = useLocation()
    const getDate = new Date().getFullYear()
    return(
        <>
            <footer className=" border-t-2 border-line px-10 pt-5 space-y-5">
                <div>
                    <h4>Sonara</h4>
                    <p className="p-muted">The first place where voice meets text in <br /> perfect privacy.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <h5>EXPLORE</h5>
                        <ul className="muted flex-col flex">
                            <Link to={'/'} className={location.pathname === '/' ? 'text-text' : 'text-muted'}>Home</Link>
                            <Link to={'/about'} className={location.pathname === '/about' ? 'text-text' : 'text-muted'}>About</Link>
                            <Link to={'/pricing'} className={location.pathname === '/pricing' ? 'text-text' : 'text-muted'}>Pricing</Link>
                            <Link to={'/support'} className={location.pathname === '/support' ? 'text-text' : 'text-muted'}>Support</Link>
                        </ul>
                    </div>

                    <div>
                        <h5>CONNECT</h5>
                        <ul className="muted">
                            <li><a href="" className="active:text-text">Twitter</a></li>
                            <li><a href="" className="active:text-text">Instagram</a></li>
                            <li><a href="" className="active:text-text">Threads</a></li>
                        </ul>
                    </div>
                </div>

                <hr className="text-line h-2"/>

                <div className="flex justify-between items-center py-3">
                    <div>
                        <p className="">
                            <span> &copy; {getDate.toString()} {" "}</span>
                            Sonara.
                        </p>
                    </div>

                    <div>
                        <ul className="muted flex items-center space-x-5 text-sm">
                            <li><a href="">PRIVACY</a></li>
                            <li><a href="">TERMS</a></li>
                        </ul>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer;