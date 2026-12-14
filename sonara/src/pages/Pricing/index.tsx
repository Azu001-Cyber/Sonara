import Box from "../../components/ui/Box";
import { PriceTier } from "./data/PriceingTier";

import Button from "../../components/ui/Button";

// import TierSwitch from "./TierSwitch";
import TierButton from "./TierButton";
import { useState } from "react";
import { CircleCheck } from "lucide-react";

const Pricing = () => {

    // const [pricetier, setPriceTier] = useState(PriceTier);

    const [plan, setPlan] = useState('monthly')

    function handelTierSwitch(arg:string){
        console.log(arg, 'got clicked')
        setPlan(arg)

    }

    return(
        <>
            <section className="flex flex-col justify-center items-center my-15 gap-5 text-center">
                <div>
                    <h1>Simple, transparent 
                        <span className="text-accent">{" "}pricing</span>
                    </h1>
                    <p>Choose the plan that resonates with your journey. No hidden fees <br /> just pure reflection.</p>
                </div>

                <div>
                    <Box className={'flex rounded-pill px-10 py-1 gap-5'}>
                        <Button label={'Monthly'} className={plan === 'monthly' ? 'tier-switch-active' : 'tier-switch'} onEvent={() => handelTierSwitch("monthly")}/>

                        <Button label={'Annual'} className={plan === 'annual' ? 'tier-switch-active' : 'tier-switch'} onEvent={() => handelTierSwitch('annual')}/>
                    </Box>
                </div>

                <div>
                    <div className="text-start grid grid-cols-1  md:grid-cols-3 max-w-full md:max-w-6xl gap-10 p-10">
                        {PriceTier.filter(data =>  data.plan === plan).map(data => (
                            <div key={data.id}>
                                <Box className={'flex flex-col space-y-5'}>
                                    <h3 className="muted">{data.name}</h3>

                                    
                                    <div className="flex flex-col">
                                        <p className="font-bold text-text text-font-sm ">${data.price}<span className="muted text-sm font-light">/month</span></p>
                                        {plan === "monthly" && <p className="h-10">Billed monthly. cancel anytime</p>}
                                    </div>
                                    

                                    <p className="text-wrap">{data.desc}</p>

                                    <div>
                                        {data.offers.map((item, id) => (
                                            <ul key={id} className="space-y-5">
                                                <li className="flex gap-5"><CircleCheck className="text-accent"/> {item}</li>
                                            </ul>
                                        ))}
                                    </div>

                                    <div className="my-10">
                                        <TierButton label={'Get Started'} to={'/waitlist'}/>
                                    </div>
                                </Box>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default Pricing;