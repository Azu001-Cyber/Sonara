
import { Link } from "react-router";

const Logo = () => {

    return(
        <>
            <div className="w-10">
                <Link to={'/'} className="flex items-center flex-nowrap gap-1">
                    <img src='/sonara-mark.svg' alt="sonara logo" />
                    <span className='text-xl'>
                        Sonara
                    </span>
                </Link>
            </div>
        </>
    )
} 

export default Logo;