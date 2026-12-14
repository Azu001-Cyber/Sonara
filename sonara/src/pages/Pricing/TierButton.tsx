
import Button from "../../components/ui/Button";

const TierButton = ({label, className}) =>{
    return(
        <>
            <Button className={`w-full rounded-sm border border-accent text-text py-5 ${className}`} label={label}/>
        </>
    )
}

export default TierButton;