import Box from "../../components/ui/Box";
import { PriceTier } from "./data/PriceingTier";

import Button from "../../components/ui/Button";

// import TierSwitch from "./TierSwitch";
import TierButton from "./TierButton";
import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { useNavigate } from "react-router";

type Plan = "monthly" | "annual";


const Pricing = () => {

    // const [pricetier, setPriceTier] = useState(PriceTier);
    const navigate = useNavigate()
    const [plan, setPlan] = useState<Plan>("monthly");

    function handleTierSwitch(selectedPlan: Plan) {
    setPlan(selectedPlan);
    }

    return(
        <>
            <section className="flex flex-col justify-center items-center my-15 gap-5 text-center">
                <div className="">
                    <h1 className="p-3 text-wrap">Simple, transparent 
                        <span className="text-accent">{" "}pricing</span>
                    </h1>
                    <p>Choose the plan that resonates with your journey. No hidden fees <br className="hidden sm:inline" /> just pure reflection.</p>
                </div>

                {/* Billing Toggle */}
                <div>
                    <Box className={'flex items-center rounded-pill px-10 py-1 gap-5'}>
                        <Button 
                            label={'Monthly'} 
                            className={plan === 'monthly' ? 'tier-switch-active' : 'tier-switch'} 
                            onEvent={() => handleTierSwitch("monthly")}/>

                        <Button 
                            label={'Annual (-21%)'} 
                            className={plan === 'annual' ? 'tier-switch-active' : 'tier-switch'} 
                            onEvent={() => handleTierSwitch('annual')}/>
                    </Box>
                </div>

                {/* Pricing Cards Grid */}
                <div>
                    <div className="text-start grid grid-cols-1  md:grid-cols-3 w-full md:max-w-6xl gap-6 p-4">
                        {PriceTier.filter(data =>  data.plan === plan).map(data => {
                            const isPopular = data.name.includes("PLUS");

                            return (
                                <div key={data.id} className="h-full">
                                    <Box className={`flex flex-col h-full p-8 space-y-6 relative ${isPopular ? "border-3! border-accent!" : ""}`}>

                                        {/* Popular Badge */}
                                        {isPopular && (
                                        <span className="absolute -top-3.5 left-50  bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                                            Most Popular
                                        </span>
                                        )}

                                        {/* Tier Name */}
                                        <h3 className="muted font-semibold tracking-wider text-sm">{data.name}</h3>

                                        {/* Price & Billing Frequency */}
                                        <div className="flex flex-col space-y-1">
                                            <p className="font-bold text-text text-font-sm ">
                                                ${data.price}
                                                <span className="muted text-sm font-light">/month</span>
                                            </p>
                                            <p className="h-5 muted text-xs">
                                                {data.price === 0 ? "Free forever"
                                                : plan === "monthly"
                                                ? "Billed monthly. Cancel anytime"
                                                : `Billed $${data.price * 12} annually`}
                                            </p>
                                        </div>
                                        
                                        {/* Description */}
                                        <p className="text-sm leading-relaxed">{data.desc}</p>

                                        {/* <hr className="border-text/90"/> */}

                                        {/* Features List */}
                                            <ul className={'space-y-4 flex-1'}>
                                                {data.offers.map((item, index) => (
                                                    <li key={index} className="flex items-start gap-3 text-sm">
                                                        <CircleCheck className="text-accent w-5 h-5 shrink-0 mt-0.5"/>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            {/* CTA Button Pinned to Bottom */}
                                            <div className="mt-auto w-full">
                                                <TierButton 
                                                    className={"w-full rounded-sm border border-accent text-text py-5 cursor-pointer tier-btn"} 
                                                    label={'Get Started'}
                                                    onEvent={ () => navigate('/waitlist')}/>
                                            </div>
                                    </Box>
                                </div>
                        );
                        })}
                    </div>
                </div>
            </section>
        </>
    )
}

export default Pricing;