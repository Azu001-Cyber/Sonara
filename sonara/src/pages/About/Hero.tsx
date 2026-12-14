import Box from "../../components/ui/Box";


const AboutHero = () => {
    return(
        <>
            <div className="flex flex-col md:flex-row items-center px-10 py-15 gap-10">

                <div className="p-5">
                    {/* text div */}
                    <h1>A sanctuary for your <span className="text-accent">thoughts</span></h1>
                    {/* <p>Every emotion has a frequency. In the modern world, Sonara is a sanctuary for vocal hygiene.</p> */}
                    <p className="text-wrap">When we speak our truth into the void, the void doesn’t just listen. <br /> It reflects. Sonara turns raw expression into structured healing <br /> through reflective resonance.</p>
                </div>

                <div>
                    <Box className={'p-10 space-y-5'}>
                        <p className="font-display text-text italic">"Voice is the direct line to the subconscious. To speak is to begin the process of letting go."</p>
                        <span className="text-accent text-sm">THE SONARA INTENT</span>
                    </Box>
                </div>

            </div>
        </>
    )
}

export default AboutHero;