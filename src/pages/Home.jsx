import { Button } from "../components/common/button";
import { Input } from "../components/common/input";
import HeroImage from "../assets/Hero.avif";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";

function Home() {
  return (
    <>
        <Navbar/>

        <main>
        <div className="flex gap-10 px-12 h-screen">
        <div className="h-1351 w-260 rounded-4xl">
            <img src={HeroImage} alt="hero image" className="rounded-4xl"/>
            <p className="text-xs text-gray-500">Stocks and prediction markets not available in your jurisdiction.</p>
        </div>
        <div className="flex flex-col gap-4 py-40">
            <div className="gap-2">
                <p className="text-[80px] font-semibold">The future of finance is here.</p>
                <p className="text-[18px]">Trade crypto and more on a platform you can trust.</p>
            </div>
            <div className="flex gap-3">   
                <div><Input placeholder="satoshi@nakamoto.com" size="medium" rounded="large"/></div>
                <Button size="large" rounded="large" label="Sign Up" variant="blue"></Button>
            </div>  
        </div>
        </div>

    <div className="flex gap-10 px-12 h-screen bg-[#E9E9E9]">
        <div className="flex flex-col gap-4 my-40">
            <div className="gap-2">
                <p className="text-[45px] font-semibold">Explore crypto like Bitcoin, Ethereum, and Dogecoin</p>
                <p className="text-[16px] text-[#696969]">Simply and securely buy, sell, and manage hundreds of cryptocurrencies.</p>
            </div>
            <div className="flex gap-3">
                <Button size="large" rounded="large" label="See more assets" variant="black"></Button>
            </div>  
        </div>
        <div className="h-1000 w-260 rounded-4xl">
            <img src={HeroImage} alt="hero image" className="rounded-4xl"/>
        </div>
    </div>

     <div className="flex gap-10 px-30 h-screen">
        <div className="h-260 w-160 rounded-4xl">
            <img src="./Advanced.webp" alt="hero image" className="rounded-4xl"/>
        </div>
        <div className="flex flex-col gap-4 py-12">
            <div className="flex flex-col gap-15">
                <div className="h-20 w-140"> <p  className="text-[44px] font-semibold">Powerful tools, designed for the advanced trader.</p></div>
                <div className="h-20 w-130"><p className="text-[18px]">Powerful analytical tools with the safety and security of Coinbase deliver the ultimate trading experience. Tap into sophisticated charting capabilities, real-time order books, and deep liquidity across hundreds of markets.</p></div>
            </div>
            <div className="flex mt-7">
                <Button size="large" rounded="large" label="Start trading" variant="black"></Button>
            </div>  
        </div>
    </div>

    <div className="flex gap-10 px-50 h-screen">
        <div className="flex flex-col gap-5 py-12">
            <div className="text-[#656565] text-sm border border-[#D8D8D8] h-10 w-30 flex justify-center items-center rounded-xl font-semibold">
                COINBASE ONE
            </div>
            <div className="flex flex-col gap-12">
                <div className="h-20 w-100"> <p  className="text-[44px] font-semibold">Zero trading fees, more rewards.</p></div>
                <div className="h-20 w-130"><p className="text-[18px]">Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more.</p></div>
            </div>
            <div>
                <Button size="large" rounded="large" label="Claim free trial" variant="black"></Button>
            </div>  
        </div>
         <div className="h-110 w-140 bg-[#EEF0F3] rounded-4xl flex justify-center items-center border border-[#D1D1D1]">
            <img src="./zero_fees_us .avif" alt="hero image" className="rounded-4xl h-110 w-120"/>
        </div>
    </div>

    <div className="flex gap-10 px-50 h-screen">
        <div className="flex justify-center items-center">
            <img src="./CB_LOLP__1_.webp" alt="hero image" className="rounded-4xl h-110 w-160  border border-[#D1D1D1]"/>
        </div>
        <div className="flex flex-col py-43">
            <div className="text-[#656565] text-sm border border-[#D8D8D8] h-10 w-30 flex justify-center items-center rounded-xl font-semibold mb-3">
                BASE APP
        </div>
        <div className="flex flex-col gap-18">
            <div className="h-20 w-140"> <p  className="text-[44px] font-semibold">Countless ways to earn crypto with the Base App.</p></div>
            <div className="h-20 w-130"><p className="text-[18px]">An everything app to trade, create, discover, and chat, all in one place.</p></div>
        </div>
        <div>
            <Button size="large" rounded="large" label="Learn more" variant="black"></Button>
        </div>  
        </div>
    </div>

    <div className="bg-[#e8e8e8] px-50 py-16 min-h-screen">
        <div className="flex justify-between items-start mb-12">
            <div className="text-[64px] font-semibold text-black w-120 h-70">
            New to crypto? Learn some crypto basics
            </div>
            <div className="flex flex-col gap-6 max-w-sm pt-2">
            <p className="text-[#555] text-xl ">
                Beginner guides, practical tips, and market updates for first-timers, experienced investors, and everyone in between
            </p>
            <button className="w-fit bg-[#0a0a0a] text-white rounded-full px-7 py-3 text-sm font-semibold cursor-pointer">
                Read More
            </button>
            </div>
        </div>
    <div className="grid grid-cols-3 gap-6">
  
  <div>
    <img src="/usdc.avif" alt="USDC article" className="rounded-4xl mb-4 w-full h-48 object-cover"/>
    <h3 className="text-[34px] font-semibold text-black mb-3 leading-snug tracking-tight cursor-pointer hover:underline hover:decoration-2">
      USDC: The digital dollar for the global crypto economy
    </h3>
    <p className="text-[#666] text-[17px] leading-relaxed">
      Coinbase believes crypto will be part of the solution for creating an open financial system that is both more efficient and more...
    </p>
  </div>

  <div>
    <img src="/Replace_Bank.avif" alt="Crypto bank article" className="rounded-4xl mb-4 w-full h-48 object-cover"/>
    <h3 className="text-[34px] font-semibold text-black mb-3 leading-snug tracking-tight cursor-pointer hover:underline hover:decoration-2">
      Can crypto really replace your bank account?
    </h3>
    <p className="text-[#666] text-[17px] leading-relaxed">
      If you're a big enough fan of crypto, you've probably heard the phrase "be your own bank" or the term "bankless" — the idea being that...
    </p>
  </div>

  <div>
    <img src="/Learn_Illustration_Ultimate_Guide_Bitcoin.png" alt="Crypto investing article" className="rounded-4xl mb-4 w-full h-48 object-cover"/>
    <a className="text-[34px] font-semibold text-black mb-3 leading-snug tracking-tight cursor-pointer hover:underline hover:decoration-2">
      When is the best time to invest in crypto?
    </a>
    <p className="text-[#666] text-[17px] leading-relaxed">
      Cryptocurrencies like Bitcoin can experience daily (or even hourly) price volatility. As with any kind of investment, volatility may cause...
    </p>
  </div>

</div>
    </div>

    <div className="flex gap-10 px-12 h-screen">
        <div className="flex flex-col gap-4 py-20">
            <div className="gap-2">
                <p className="text-[80px] font-semibold">Take control of your money.</p>
                <p className="text-[18px]">Start your portfolio today and discover crypto.</p>
            </div>
            <div className="flex gap-3">   
                <div><Input placeholder="satoshi@nakamoto.com" size="medium" rounded="large"/></div>
                <Button size="large" rounded="large" label="Sign Up" variant="blue"></Button>
            </div>  
        </div>
        <div className="h-1351 w-260 rounded-4xl">
            <img src="./image.png" alt="image" className="rounded-4xl"/>
        </div>
    </div>
    </main>

    <Footer />
    </>
  )
}

export default Home
