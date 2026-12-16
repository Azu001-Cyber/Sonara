import Box from "../../components/ui/Box";
import {Mic, PenLine} from 'lucide-react';
import Figure from "./Figure";

const data = [
    {
        id:'1',
        icon: <Mic/>,
        tag:'Voice first',
        desc:'For the moment when words are too heavy to type. Record raw emotion and let Sonara transcribe it.'
    },
    {
        id:'2',
        icon: <PenLine/>,
        tag:'Text flow',
        desc:'A distraction-free canvas for delibrate reflection, with minimal taype for maximum focus.'
    }
]


const WhatWeProvide = () => {
    return(
        <>
            <section className="py-15 px-10">
                <div className="justify-self-center space-y-5">
                    <div className="p-5 text-center">
                        <h2 className="">Different depths. Same sanctuary.</h2>
                        <p className="text-muted">
                            Sonara honors both the fluid speeed of speech and the structured 
                            precision of writing. <br />Switch between modes as your mood changes.</p>
                    </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 place-items-center max-w-4xl">
                            {data.map( item => (
                                <div key={item.id}>
                                    <Box>
                                        {/* <div>
                                            {item.icon}
                                        </div> */}
                                        <h3>{item.tag}</h3>
                                        <p className="p-muted">{item.desc}</p>
                                    </Box>
                                </div>
                            ))}
                        
                        </div>

                </div>

                    <div>
                        <Figure/>
                    </div>
            </section>
        </>
    )
}

export default WhatWeProvide;