import { useState, useContext } from "react";
import { Footer } from "./signup-page";
import { useLanguage } from "./App";

function LogInPage(){
    return(
        <div className="h-auto flex flex-col gap-30  items-center bg-gradient-to-b from-red-950 from-1% to-black to-85% overflow-hidden">
            <HeroSection></HeroSection>
            <Footer></Footer>
            
        </div>
    )
}



function HeroSection(){
    const {language}= useContext(useLanguage)
    const [LogEmail, LogSetEmail] = useState('')
    const [Value, SetValue] = useState(false)
    console.log(Value)
    return(
        <div className="h-full flex flex-col gap-10">
                <div className="w-full h-auto p-10">
                    <header className="">
                        <img src="/signup-page-image/netflix-logo.svg" alt="" className="h-7 w-auto absolute top-4 left-4 md:h-10 md:top-7 md:left-7 lg:h-11 lg:left-20" />
                    </header>
                </div>
                <div className="flex flex-col gap-6 self-center p-5">
                    <div>
                        <h1 className="text-4xl font-bold text-white">{language === "Hindi" ? "साइन इन करने के लिए अपनी जानकारी दर्ज करें" : "Enter your info to sign in"}</h1>
                        <h2 className="text-xl font-normal text-zinc-500">{language === "Hindi" ? "या नए अकाउंट के साथ शुरुआत करें" : "Or get started with a new account"}</h2>
                    </div>
                    <form action="" className="flex flex-col gap-3 w-full items-center">
                        <div className="relative w-full max-w-lg">
                            <input type="email" id="LogEmail" placeholder=" "name="LogInEmail" className="border border-gray-500 h-auto focus:outline-none pt-5 pb-2 px-2 w-full max-w-lg focus:ring-white focus:ring-2 focus:ring-offset-2 focus:ring-offset-black rounded text-md text-white peer"
                            value={LogEmail} onChange={(e)=>{LogSetEmail(e.target.value)}}/>
                            <label htmlFor="LogEmail" className="absolute min-w-[230px] text-white text-sm top-1 left-2 peer-focus:top-1 peer-focus:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-lg pointer-events-none transition-all duration-200">{language === "Hindi" ? "ईमेल या मोबाइल नंबर" : "Email or mobile number"}</label>
                         </div>
                         <button className="w-full max-w-lg text-white text-2xl p-2 rounded bg-red-700 font-medium">{language === "Hindi" ? "जारी रखें" : "Continue"}</button>
                    </form>
                    <div className="flex flex-col gap-4 items-start">
                        <button className="text-white font-medium text-base" onClick={()=>{SetValue(!Value)}}>{language === "Hindi" ? "मदद पाएँ" : "Get Help"} ⌵</button>
                        <p className={`text-white font-medium text-sm underline ${Value ? "block" : "hidden"}`}>{language === "Hindi" ? "ईमेल या मोबाइल नंबर भूल गए?" : "Forgot email or mobile number?"}</p>
                        <p className={`text-white font-medium text-sm underline ${Value ? "block" : "hidden"}`}>{language === "Hindi" ? "साइन इन करने के बारे में और जानें" : "Learn more about sign-in"}</p>
                        <p className="text-zinc-500 text-sm">{language === "Hindi" ? "यह पेज Google reCAPTCHA द्वारा सुरक्षित है ताकि यह सुनिश्चित किया जा सके कि आप बॉट नहीं हैं।" : "This page is protected by Google reCAPTCHA to ensure you're not a bot."}</p>
                    </div>
                </div>
            </div>
    )
}


export default LogInPage;