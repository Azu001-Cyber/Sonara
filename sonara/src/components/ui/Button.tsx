import { Link } from "react-router"

const Button = ({to, label, className, onEvent, btnState}) => {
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