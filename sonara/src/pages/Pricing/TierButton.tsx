
interface TierButtonProps{
    label:string;
    className?:string;
    onEvent?: () => void;
}
const TierButton = ({label, className, onEvent}:TierButtonProps) =>{
    return(
        <>
            <button className={className} onClick={onEvent}> 
                {label}
            </button>
        </>
    )
}

export default TierButton;