
import Button from "../../components/ui/Button";

interface FormButtonProps{
    onEvent?: () => void;
    className?: string;
    btnState?:boolean;
}
const FormButton = ({onEvent, className, btnState}:FormButtonProps) => {
    return(
        <>
            <Button className={`bg-accent text-night font-semibold p-5 rounded-md w-full cursor-pointer hover:bg-accent/80 transition-all duration-150 ${className}`} label={'Reserve my spot'} onEvent={onEvent} btnState={btnState}/>
        </>
    )
}

export default FormButton;