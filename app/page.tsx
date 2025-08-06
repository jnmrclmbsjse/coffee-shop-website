import Image from "next/image";

export default function Home() {
  return (
    <div id="page" className={`overflow-hidden w-screen h-screen bg-cover bg-center flex items-center justify-center p-4`}>
      <div className={`absolute top-4 left-4 flex`}>
        <a href={`https://www.facebook.com/UCMcoffeeStudio`}>
          <Image
            src="/facebook_icon.png"
            alt="Facebook"
            width={60}
            height={60}
          />
        </a>
        <a href={`https://www.instagram.com/ucmcoffeestudioofficial/`}>
          <Image
              src="/instagram_icon.png"
              alt="Instagram"
              width={60}
              height={60}
          />
        </a>
      </div>
      <div className={`flex flex-col gap-12 w-96 xl:w-md lg:w-sm md:w-sm`}>
        <div className={`flex flex-col gap-4`}>
          <div className={`text-5xl lg:text-4xl xl:text-6xl flex gap-4 font-playfair-display`}>
            <span className={`text-emerald-700`}>Now</span> <span className={`text-red-800`}>brewing.</span>
          </div>
          <div className={`text-5xl lg:text-4xl xl:text-6xl flex gap-4 font-playfair-display`}>
            <span className={`text-emerald-700`}>Website still</span>
          </div>
          <div className={`text-5xl lg:text-4xl xl:text-6xl flex gap-4 font-playfair-display`}>
            <span className={`text-red-800`}>sleeping.</span>
          </div>
        </div>

        <div className={`text-sm font-rubik flex flex-col gap-4`}>
          <span className={`text-neutral-800`}>
            We’re already serving smiles, sips, and seriously good brews here at UCM Coffee Studio.
          </span>
          <span className={`text-neutral-800`}>
            Our website’s still in the grinder. We’re brewing something fresh and flavorful just for you – like a perfect espresso shot, it takes time and love.
          </span>
        </div>
      </div>
      <div className={`w-40 h-40 md:w-36 md:h-36 absolute bottom-4`}>
        <Image
            src="/UCM Logo Final.png"
            alt="UCM Logo"
            fill
            className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
