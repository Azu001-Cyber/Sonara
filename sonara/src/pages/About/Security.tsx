import Box from "../../components/ui/Box"

const AboutSecurity = () => {
    return(
        <>
            <div className="bg-surface mt-5 p-5 grid grid-cols-1 md:grid-cols-2 gap-10 py-15 px-10">
                <div className="space-y-10">
                    <div className='space-y-5'>
                        <h2 className="font-sans not-italic">Encryption as an <span className='text-accent'>ethical mandate.</span></h2>
                        <p className="text-wrap">Your voice is your most personal data. 
                            We treat it with the reverence it deserves. 
                            Our architecture is designed so that even we 
                            cannot access your recordings.
                        </p>
                    </div>

                    <div className="space-y-5 text-start">
                        <div>
                            <h3>Zero-knowledge architecture</h3>
                            <p className="text">Keys are generated loccally on your device. We store only encrypted data.</p>
                        </div>
                        <div>
                            <h3>AES-256 quantum resistant</h3>
                            <p>Standard-setting encrytion for data at rest and in transit.</p>
                        </div>
                        <div>
                            <h3>No biometric tracking</h3>
                            <p>We strip voice metadata to ensure total anonymity within the system.</p>
                        </div>
                    </div>

                </div>

                <div>
                    <Box className={'justify-items-center p-15 text-center rounded-lg'}>
                        <div className="">
                            <div className="rounded-full border-2 border-dashed border-accent w-35 h-35 flex justify-center items-center animate-spin">
                                <div className="border-2 border-text rounded-full w-30 h-30">

                                </div>
                            </div>
                        </div>

                        <h2 className="">The privacy stack</h2>
                        <p>“Privacy is not a feature, it is the foundation upon which sonara is built.”</p>
                    </Box>
                </div>
            </div>
        </>
    )
}

export default AboutSecurity;