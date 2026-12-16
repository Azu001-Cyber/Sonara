import { Link } from "react-router"

interface ButtonProps{
    to?: string;
    label: string;
    className?: string;
    onEvent?: () => void;
    btnState?: boolean;
}


const Button = ({to, label, className, onEvent, btnState}:ButtonProps) => {
    return(
        <>
            <div>
                { to ? <Link to={to} className={className} onClick={onEvent}>{label}</Link> 
                : <button className={className} onClick={onEvent} disabled={btnState}>{label}</button> 
                }
            </div>
        </>
    )
}

export default Button;