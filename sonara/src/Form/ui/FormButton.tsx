
import Button from "../../components/ui/Button";

const FormButton = ({onEvent, className, btnState}) => {
    return(
        <>
            <Button className={'bg-accent text-night font-semibold p-5 rounded-md w-full cursor-pointer hover:bg-accent/80 transition-all duration-150'} label={'Reserve my spot'} onEvent={onEvent} btnState={btnState}/>
        </>
    )
}

export default FormButton;