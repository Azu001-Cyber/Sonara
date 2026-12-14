import Button from "../../components/ui/Button";

const Support = () => {
    return(
        <>
            <section className="flex flex-col justify-center items-center my-15 gap-5 text-center">
                <div>
                    <h1>We're here to 
                        <span className="text-accent">{" "}help</span>
                    </h1>
                    <p className="tracking-wide">Questions about the beta? Write to me and <br/> i will reply.</p>
                </div>

                <Button to={'/waitlist'} className={'pri-btn'} label={'Email Support'}/>
            </section>
        </>
    )
}

export default Support;