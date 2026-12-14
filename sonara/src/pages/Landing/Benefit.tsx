
import Box from "../../components/ui/Box";
import SecurityCircle from "./ui/SecurityCircle";
import FourDots from "./ui/FourDots";
import GrayTextLines from "./ui/GrayTextLines";


const data = [
    {
        id:'1',
        tag:'The Reflection Space',
        desc:'Where your thoughts come together to reveal deeper patterns.',
        illustraction: <FourDots/>
    },

    {
        id:'2',
        tag:'AI Synthesis',
        desc:'Turn your thoughts into insights you can actually understand.',
        illustraction: <GrayTextLines/>
    },

    {
        id:'3',
        tag:'Vault Security',
        desc:'End-to-end encryption. Your inner world stays private.',
        illustraction: <SecurityCircle/>
    },
]

const Benefits = () => {
    return(
        <>
            <section className="py-15 px-10">
                <div className="justify-self-center space-y-5">
                    <h2 className="text-center p-5">A space to understand you</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {data.map(item => (
                            <div key={item.id}>
                                <Box className={'space-y-5 h-60'}>
                                    <div>
                                        <h3>{item.tag}</h3>
                                        <p className="p-muted">{item.desc}</p>
                                    </div>
                                    <Box className={'bg-night! h-auto'}>
                                        {item.illustraction}
                                    </Box>
                                </Box>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default Benefits;