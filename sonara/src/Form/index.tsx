import FormButton from "./ui/FormButton";
import { useState } from "react";

interface FormData {
    fullname: string;
    email: string;
    number: string;
}

interface FormErrors {
    fullname_error: string;
    email_error: string;
    number_error: string;
}

const JoinTheWaitlist = () => {

    const [status, setStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'error'
    
    const [info, setInfo] = useState(
        {
            fullname: '',
            email: '',
            number: '',
            countryCode: '+1'
        }
    )

    const [error, setError] = useState({
        fullname_error: "",
        email_error: "",
        number_error: ""
    })



    function handleFormInfo(e:React.ChangeEvent<HTMLInputElement | HTMLSelectElement>){
        const {name, value} = e.target

        setInfo(prev => ({
            ...prev,
            [name]:value
        }))

        // setTimeout(() => {
        //     console.log(info)
        // }, 1000)
    }

    function validateField(name:string, value:string){
        let error_message = ""

        if(name === 'fullname'){
            if(!value.trim()){
                error_message = 'Name cannot be empty'
            }

        }

        if (name === "email"){
            if(!value.trim()){
                error_message = 'Email cannot be empty'
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
                error_message = "please enter a valid email address"
        }
        }

        if (name === 'number') {
            const trimmed = value.trim();
            // Remove spaces, dashes, and parentheses to count real digits
            const cleaned = trimmed.replace(/[\s\-().]/g, '');

            if (!trimmed) {
                error_message = "WhatsApp number cannot be empty";
            } else if (!/^\+?\d+$/.test(cleaned)) {
                error_message = "Number can only contain digits";
            } else if (cleaned.replace('+', '').length < 7 || cleaned.replace('+', '').length > 15) {
                error_message = "Enter a valid WhatsApp number (7–15 digits)";
            }
        }

        return error_message

    }

    const handleBlur = (e:React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target

        const message = validateField(name, value)

        setError(prev => ({
            ...prev,
            [`${name.replace("form_", "")}_error`]: message
            }))
    }

    function validateFormData(data: FormData):FormErrors{
        const form_errors: FormErrors = {
            fullname_error: "",
            email_error: "",
            number_error: "",
        }

        const errorMap: Record<keyof FormData, keyof FormErrors> = {
        fullname: "fullname_error",
        email: "email_error",
        number: "number_error",
    };

        (Object.keys(data) as Array<keyof FormData>).forEach(name => {
            const message = validateField(name, data[name])

            if(message){
                const errorKey = errorMap[name];
                form_errors[errorKey] = message;
            }
        });

        return form_errors
    }


    function handleSubmit(event:React.FormEvent<HTMLFormElement>){
        event.preventDefault()
        
        const validationErrors = validateFormData(info)
        
        setError(validationErrors)
        
        if(Object.keys(validationErrors).length > 0) return;

        setStatus("submitting");

        const payload = {
            fullname: info.fullname.trim(),
            email: info.email.trim(),
            whatsapp: `${info.countryCode}${info.number.trim().replace(/^0+/, '')}`
        };

        try {
            // TODO: Replace with your backend or Formspree/Supabase endpoint
            console.log("Ready to send payload:", payload);
            setStatus("success");
            setInfo(
                {fullname: '', 
                email: '', 
                number: '', 
                countryCode: '+234'
            })

        } catch (err) {
            setStatus("error");
            return err
        }
    }
    console.log(info)

    return(
        <>
            <div className="rounded-lg max-w-3xl justify-self-center m-10 bg-raised">
                <form action="" className="flex flex-col gap-10 justify-self-center p-10" onSubmit={handleSubmit} noValidate>

                    <div>
                        <h1>Join the Waitlist</h1>
                        <p>Be among the first to speak your mind and keep it safe. <br/>
                            We’ll message you when your spot opens.</p>
                    </div>

                    {/* name */}
                    <div className="flex flex-col space-y-3 p-5">
                        <label htmlFor="fullname">Full name</label>
                        <input 
                        type="text" 
                        name="fullname" 
                        id="fullname" 
                        className={error.fullname_error ? "form-fields outline-danger outline-3 p-4" : 'form-fields p-4'}
                        value={info.fullname}
                        onChange={handleFormInfo}
                        onBlur={handleBlur}
                        required />
                        {error.fullname_error && <p className="text-danger">{error.fullname_error}</p>}
                    </div>
                    {/* email */}
                    <div className="flex flex-col space-y-3 p-5">
                        <label htmlFor="email">Email</label>
                        <input 
                        type="email" 
                        name="email" 
                        id="email"  
                        value={info.email}
                        onChange={handleFormInfo}
                        onBlur={handleBlur}
                        className={error.email_error ? "outline-3 outline-danger form-fields p-4" : "form-fields p-4"} 
                        required/>
                        {error.email_error && <p className="text-danger">{error.email_error}</p>}
                    </div>

                    {/* number */}
                    <div className="flex flex-col space-y-3 p-5">
                        <label htmlFor="">WhatsApp number</label>
                        <div className="space-x-5 flex flex-nowrap">
                            <select name="countryCode" id="" className=" form-fields p-4" value={info.countryCode} onChange={handleFormInfo}>
                                <option value="+1">+1</option>
                                <option value="+234">+234</option>
                                <option value="+233">+233</option>
                                <option value="+254">+254</option>
                                <option value="+27">+27</option>
                                <option value="+44">+44</option>
                                <option value="+91">+91</option>
                            </select>
                            <input 
                            type="tel" 
                            name="number" 
                            id="" 
                            value={info.number}
                            onChange={handleFormInfo}
                            onBlur={handleBlur}
                            className={error.number_error ? "form-fields p-4 w-full outline-3 outline-danger" :"form-fields p-4 w-full"}
                            required/>
                        </div>
                        {error.number_error && <p className="text-danger">{error.number_error}</p>}
                    </div>

                    <div className="space-y-5">
                        <FormButton className="w-full" btnState={status === 'submitting'}/>
                        {status === "success" && (<p className="text-calmGreen text-center">You’re on the list! We’ll reach out soon.</p>)}
                        {status === "error" && <p className="text-red-400 text-center">Something went wrong. Please try again.</p>}
                        <p className="text-center">We only use these details to invite you to <br />the beta. No spam.</p>
                    </div>

                </form>
            </div>
        </>
    )
}

export default JoinTheWaitlist;