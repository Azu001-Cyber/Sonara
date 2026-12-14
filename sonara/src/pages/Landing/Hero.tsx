import Button from "../../components/ui/Button";

const Hero = () => {
    return(
        <>
            <section className="py-15 px-10 border-line border-b">
                <div className="p-5 flex flex-col space-y-10">
                    <div>
                        <h1 className="">
                                Speak your mind <br />
                                <span className="gradient-text">Keep it safe</span>
                        </h1>
                        <p className="text-font-lead p-muted">A sanctuary for voice and text journaling. 
                            <br /> Translate the frequency  of your thoughts into the clarity of your story.</p>
                    </div>

                    <div>
                        <Button label={'Record a thougth'} className={'bg-accentSoft text-night font-semibold p-5 rounded-md w-full cursor-pointer shadow-text shadow-sm hover:bg-accentSoft/80 active:scale-95 transition-all duration-150 border-muted border tracking-tighter'} to={'/waitlist'}/>
                    </div>
                </div>

                <div className="p-5">
                {/* iphone app illustration */}
                </div> 
            </section>
        </>
    )
} 

export default Hero;