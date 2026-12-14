import Box from "../../components/ui/Box"

const Story = () =>{
    return(
        <> 
            <div className="flex flex-col gap-10 justify-self-center text-center py-15">
                <div className="">
                    <h2>The story behind sonara</h2>
                    <p>Built for the thoughts we don't always say out loud.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 max-w-full md:max-w-6xl gap-10 text-start p-10">
                    <Box className={'p-10'}>
                        <h3>Clarity through reflection</h3>
                        <p>By writing or speaking your thoughts out, you begin to see patterns, make connections, and gain clarity over time.</p>
                    </Box>

                    <Box className={'p-10'}>
                        <h3>Release tension</h3>
                        <p>The mind holds on,and the body follows. Giving your thougths a voice, or a place. helps your release what you've been carrying.</p>
                    </Box>

                    <Box className={'p-10'}>
                        <h3>Offload your thoughts</h3>
                        <p>Write or speak your thoughts, and free mental space for what matters.</p>
                    </Box>
                </div>
            </div>
        </>
    )
}

export default Story;