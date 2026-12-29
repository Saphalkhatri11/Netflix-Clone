import { useState, useContext, useRef, useEffect} from "react";
import { useLanguage } from "./App";
import {Link } from "react-router-dom";



function Signup(){
    
    return(
        <div className="h-full flex flex-col bg-black ">
           <HeroSection></HeroSection>
           <MainBody></MainBody>
        </div>
    )
}

function HeroSection(){
    return(
        <div className="h-auto w-full overflow-hidden ">
            <div className="relative min-h-screen w-full  bg-[url(/signup-page-image/signup-page-backgroung-image.jpg)] overflow-hidden bg-cover bg-center bg-no-repeat">
             <div className="absolute inset-0 bg-black/80"></div>
               <img src="/signup-page-image/netflix-logo.svg" alt="" className="h-7 w-auto absolute top-8 left-8" />
               <TopLeft></TopLeft>
            <MidSection></MidSection>
            <div className="w-full  z-2 absolute bottom-0 h-13  overflow-hidden bg-transparent ">
              <div className="bg-black w-[120vw] h-50 top-0 relative -left-[10vw] border rounded-t-[90%] border-t-5 border-x-3 border-red-600 border-b-0"></div>
            </div>
            </div>
            
           
           
          

        
        </div>
    )
}


function TopLeft(){
    const { language, setLanguage} = useContext(useLanguage);
    return(
        <div className="
        absolute
        right-10
        w-auto
        top-8 
        flex 
        gap-4 
        ">
            <select name="Language" value={language} onChange={(e) => setLanguage(e.target.value)} id="" className="
            bg-stone-950
            text-base
            w-7
            sm:w-auto
            border 
            px-3           
           text-white">
                <option value="English" className="text-black bg-white">English</option>
                <option value="Hindi" className="text-black bg-white">हिन्दी </option>
            </select>
            <Link to="/in/login" className="
            text-base 
            bg-red-600 
            text-white 
            px-3 
            py-1 
            rounded">{language === "Hindi" ? "साइन इन करें"  : "Sign In" }</Link>
        </div>)
}

function MidSection(){
    const {language, setLanguage} = useContext(useLanguage);
    const [email, updateEmail] = useState("");
    return(

    <>    
    <div className="absolute top-25 w-full flex flex-col justify-center overflow-hidden   ">
            <p className="
            text-4xl
            lg:text-5xl
            p-6 
            font-bold 
            text-center
            w-auto
            text-white">{language === "English" ? "Unlimited movies, shows, and more" : "अनलिमिटेड फ़िल्में, शो और बहुत कुछ"}</p>

            <p className="
            mt-1
            text-lg
            font-medium  
            text-center
            w-full 
            text-white
            ">{language === "English" ? " Starts at ₹149. Cancel at any time" : "₹149 से शुरू। कभी भी कैंसल करें"}</p>
            <p className="
            text-lg  
            text-center 
            text-white
            mt-4 ">{language === "English" ? "Ready to watch? Enter your email to create or restart your membership" : "देखने के लिए तैयार हैं? अपनी मेंबरशिप बनाने या फिर से शुरू करने के लिए अपना ईमेल डालें"}</p>
            <form action=""  onSubmit={(e) => e.preventDefault()} className="mt-8 relative  left-0 w-full px-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center py-2">
                <div className="w-full max-w-md relative ">                   
                    <input type="email" name="email" value={email} maxLength={50} onChange={(e) => updateEmail(e.target.value)} 
                    className="
                    border
                    bg-transparent
                    text-white
                    w-full
                    h-12
                    px-4 
                    pt-6 
                    pb-3 
                    peer
                    rounded-sm
                    focus:outline-none 
                    focus:ring-2 
                    focus:ring-white-500 
                    focus:ring-offset-2
                  focus:ring-offset-black" />
                  <label className="absolute top-3 left-4 text-zinc-400 pointer-events-none text-lg peer-focus:top-1 peer-focus:text-sm transition-all duration-300  ">{language === "English" ? "Email address" : "ईमेल एड्रेस"}</label>
            </div>   
            <button type="submit"
              className=" 
                w-max
                shrink-0
                rounded
                text-2xl
                px-6
                py-2
                bg-red-600
                text-white
                font-medium ">{language === "English" ? "Get started ❯ ": "शुरू करें  ❯"}
                </button>
                                



            </form>
                
            </div>
            
          </>  

        
    )
}


//making the first corosel
//making an object to store the data for the first corosel


function MainBody(){
    return(
        <div className="w-auto h-auto bg-black ">
            <div className=" bg-black flex flex-col gap-5  p-5 lg:px-25 lg:py-15 mx-auto 
            max-w-[1300px]">
                <TrendingSection></TrendingSection>
                <ReasonSection></ReasonSection>
                <QuestionBox></QuestionBox>
                <LastEmail></LastEmail>
                <Footer></Footer>
            </div>
    </div>)
}

const coroselFirst = [
    {
        id: 1,
        img: "/signup-page-image/corousel-first/infinity-war.jpg",
        rank: 1,
    },
    {
        id: 2,
        img: "/signup-page-image/corousel-first/clay-face.jpg",
        rank: 2,
    },
    {
        id: 3,
        img: "/signup-page-image/corousel-first/joker-lol.jpg",
        rank: 3,
    },
    {
        id: 4,
        img: "/signup-page-image/corousel-first/lord-of-ring.jpg",
        rank: 4,
    },
    {
        id: 5,
        img: "/signup-page-image/corousel-first/tenet-1.jpg",
        rank: 5,
    },
    {
      id:6,
      img: "/signup-page-image/corousel-first/spiderman.png",
      rank:6,
    },
     {
      id:7,
      img: "/signup-page-image/corousel-first/chacha.jpg",
      rank:7,
    },
     {
      id:8,
      img: "/signup-page-image/corousel-first/batman.jpg",
      rank:8,
    },
     {
      id:9,
      img: "/signup-page-image/corousel-first/matrix.jpg",
      rank:9,
    },
     {
      id:10,
      img: "/signup-page-image/corousel-first/fight.jpg",
      rank:10,
    }
]

function TrendingSection() {
  const { language } = useContext(useLanguage);
   const [SelectedMovie, SetSelectedMovie] = useState(null)

  // 1. References to the viewport and the complete poster track
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  // 2. State: how far the track has moved
  const [position, setPosition] = useState(0);

  // 3. State: the maximum distance the track can move
  const [maxPosition, setMaxPosition] = useState(0);

  // 4. Calculate the maximum distance whenever the size changes
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track) return;

    const calculateMaxPosition = () => {
      const viewportWidth = viewport.clientWidth;
      const trackWidth = track.scrollWidth;

      const maximum = Math.max(
        0,
        trackWidth - viewportWidth
      );

      setMaxPosition(maximum);

      // If the screen becomes smaller, keep position valid
      setPosition((previous) =>
        Math.min(previous, maximum)
      );
    };

    calculateMaxPosition();

    const observer = new ResizeObserver(
      calculateMaxPosition
    );

    observer.observe(viewport);
    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  // 5. Move the carousel forward
  const handleNext = () => {
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track) return;

    const viewportWidth = viewport.clientWidth;

    // Move by 80% of the visible width
    const scrollAmount = viewportWidth * 0.8;

    const maximum = Math.max(
      0,
      track.scrollWidth - viewportWidth
    );

    setPosition((previous) =>
      Math.min(previous + scrollAmount, maximum)
    );
  };

  // 6. Move the carousel backward
  const handlePrev = () => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const scrollAmount = viewport.clientWidth * 0.8;

    setPosition((previous) =>
      Math.max(previous - scrollAmount, 0)
    );
  };

  return (
    <div className="text-white flex gap-5 flex-col overflow-hidden">

      <h2 className="text-2xl font-bold">
        {language === "English"
          ? "Trending Now"
          : "ट्रेंडिंग नाउ"}
      </h2>

      {/* Visible carousel window */}
      <div
        ref={viewportRef}
        className="overflow-hidden h-40 relative"
      >

        {/* Complete poster track */}
        <div
          ref={trackRef}
          className="flex flex-row gap-5 h-full w-max"
          style={{
            transform: `translateX(-${position}px)`,
            transition: "transform 400ms ease-in-out",
          }}
        >

          {coroselFirst.map((movie) => (
            <div
              key={movie.id}
              onClick={() => setSelectedMovie(movie)}
              className="h-full aspect-[2/3] shrink-0 rounded-xl overflow-hidden transition-transform duration-300 ease-in-out hover:scale-110"
            >
              <img
                src={movie.img}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          ))}

        </div>

        {/* Next button */}
        <div className="h-full w-12 absolute right-0 top-0 bg-gradient-to-l from-black to-transparent flex justify-center items-center">

          <button
            onClick={handleNext}
            disabled={position >= maxPosition}
            className="text-white text-center py-8 px-2 text-5xl font-extralight rounded-2xl bg-neutral-800/80 hover:bg-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ›
          </button>

        </div>

        {/* Previous button */}
        <div className="h-full w-12 absolute left-0 top-0 bg-gradient-to-r from-black to-transparent flex justify-center items-center">

          <button
            onClick={handlePrev}
            disabled={position <= 0}
            className="text-white text-center py-8 px-2 text-5xl font-extralight rounded-2xl bg-neutral-800/80 hover:bg-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ‹
          </button>

        </div>

      </div>
    </div>
  );
}


function ModalPop(){
 

  return(
    <div className="fixed inset-0 flex items-center justify-center bg-black/70">

    </div>
  )
}



function ReasonSection(){
  return(
  <div className=" bg-black overflow-hidden w-full p-5">
      <h2 className="text-white text-2xl font-medium">More reasons to join</h2>
      <div className=" h-auto relative mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-4  ">
        <Card title="Enjoy on your TV" description="Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more." img="/signup-page-image/Reason/image1.png" className=""> </Card>
        <Card title="Download your shows to watch offline" description="Save your favourites easily and always have something to watch." img="/signup-page-image/Reason/image2.png" className=""></Card>
        <Card title="Watch everywhere" description="Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV." img="/signup-page-image/Reason/image3.png" className=""></Card>
        <Card title="Create profiles for kids" description="Send kids on adventures with their favourite characters in a space made just for them — free with your membership.

" img="/signup-page-image/Reason/image4.png" className=""></Card>

      </div>

  </div>)
}


function Card({title, description, img}){
  return(
    <div className=" bg-gradient-to-br from-[#192247] to-[#210e17] flex flex-col gap-2 p-3 rounded-xl h-auto">
      <h3 className="text-white text-xl font-medium lg:text-2xl lg:font-bold">{title}</h3>
      <p className="text-zinc-300 text-base font-light">{description}</p>
      <div className="h-auto w-auto  self-end">
        <img src={img} alt="" className="object-contain w-20 h-20 "/>
      </div>
    </div>
  )
}


function QuestionBox(){
  return(
  <div className="  bg-black w-full h-auto flex flex-col gap-4 p-8 mx-auto ">
      <h2 className="text-base font-medium text-white text-lg font-medium">Frequently Asked Question</h2>
      <div className="flex flex-col gap-4 lg:flex-row lg:justify-around ">
        <div className="flex flex-col gap-4  flex-1">
          <Question question="What is Netflix" answer="Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.

          You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!"> 
          </Question>
          <Question question="How much does Netflix cost?" answer="Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649/month.">
          </Question>
          <Question question=" Where can i watch?" answer="Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.

          You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere."></Question>
      </div>

      <div className="flex flex-col gap-4 flex-1">
          <Question question="How do i cancel?" answer="Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.">

          </Question>
          <Question question=" What can i watch on Netflix" answer="Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.">

          </Question>
          <Question question="Is Netflix good for kids?" answer="The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.

    Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see."></Question>
    </div>
        
</div>
</div>)
}
  
      

function Question({question, answer}){
const [set, reset] = useState(false)
console.log(set)

  return(
    <div className="text-white flex flex-col gap-1 ">
      <div className=" bg-neutral-800 flex flex-row justify-between px-4 " onClick={()=>{reset(!set)}}>
        <h3 className="text-xl lg:text-2xl my-auto " >{question}</h3>
        <p className={`text-7xl font-thin items-center ${set ?  "rotate-45" :  "rotate-0"} transition-transform duration-300`}>+</p>
      </div>
      <p className={`text-xl lg:text-2xl bg-neutral-800 p-6 ${set ? "block" : "hidden"} transition-all duration-500`}>{answer}</p>
    </div>
  )
}

function LastEmail(){
  const [email, setEmail] = useState("")
  return(
    <div className="text-white flex flex-col gap-3 w-full overflow-hidden">
      <p className="text-base text-white  text-center">Ready to watch? Enter your email to create or restart your membership.</p>
      <form  onSubmit={(e) => e.preventDefault()} className="flex flex-row gap-3 w-full flex-wrap relative  justify-center p-2 ">
        <div className="md:w-lg">
            <div className="relative w-full">
              <input type="email" onChange={(e)=>{setEmail(e.target.value)}} id="second-email" name="email" placeholder="" className={` w-full border focus:ring-2 ring-offset-4 outline-none rounded ring-offset-black peer px-3 pt-6 pb-2 " value={email}`} />
              <label htmlFor="second-email" className={`absolute top-1 left-3 peer-focus:top-1 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-5` }>Email address</label>
          </div>
        </div>
        <button className="px-5 py-4  text-lg font-bold bg-red-600 rounded-sm shrink-0">Get Started&nbsp;&nbsp;&nbsp;〉</button>
      </form>
    
    </div>
  )
}



export function Footer(){
  return(
    <div className="text-white flex flex-col gap-4 p-4 bg-black border-white w-full">
      <p className="text-zinc-400">Questions? call 000-800-919-1743</p>
      <div className="grid grid-cols-1 gap-y-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 text-base">
          <a href="https://help.netflix.com/support/412" className="text-zinc-400 underline">FAQ</a>
          <a href="https://help.netflix.com/" className="text-zinc-400 underline">Help Centre</a>
          <a href="https://www.netflix.com/youraccount" className="text-zinc-400 underline">Account</a>
          <a href="https://media.netflix.com/" className="text-zinc-400 underline">Media Centre</a>
          <a href="http://ir.netflix.com/" className="text-zinc-400 underline">Investor Relations</a>
          <a href="https://jobs.netflix.com/jobs" className="text-zinc-400 underline">Jobs</a>
          <a href="https://www.netflix.com/watch" className="text-zinc-400 underline">Ways to Watch</a>
          <a href="https://help.netflix.com/legal/termsofuse" className="text-zinc-400 underline">Terms of Use</a>
          <a href="https://help.netflix.com/legal/privacy" className="text-zinc-400 underline">Privacy</a>
          <a href="https://www.netflix.com/in/#" className="text-zinc-400 underline">Cookie Preferences</a>
          <a href="https://help.netflix.com/legal/corpinfo" className="text-zinc-400 underline">Corporate Information</a>
          <a href="https://help.netflix.com/contactus" className="text-zinc-400 underline">Contact Us</a>
          <a href="https://fast.com/" className="text-zinc-400 underline">Speed Test</a>
          <a href="https://help.netflix.com/legal/notices" className="text-zinc-400 underline">Legal Notices</a>
          <a href="https://www.netflix.com/in/browse/genre/839338" className="text-zinc-400 underline">Only on Netflix</a>
      </div>
      <p className="text-zinc-400">Netflix India</p>
      <p className="text-zinc-600 text-sm">This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
    
    </div>
  )
}






export default Signup

