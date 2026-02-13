import Image from "next/image";

export function HeroCollage() {
  return (
    <section id="home" className="hero-wrap mx-auto mt-12 max-w-[1180px] px-6 sm:mt-16">
      <div className="relative pb-12 sm:pb-16 md:min-h-[760px] md:pb-20 lg:min-h-[860px]">
        <div className="absolute left-0 top-20 hidden w-[24%] min-w-[190px] md:block">
          <Image
            className="hero-float object-cover"
            src="/jonny%20church%20pics/DSC03141.JPG"
            alt="Documentary church portrait"
            width={720}
            height={980}
            sizes="(min-width: 1024px) 22vw, 35vw"
          />
        </div>

        <div className="absolute bottom-6 left-[13%] hidden w-[22%] min-w-[180px] md:block">
          <Image
            className="hero-float [animation-delay:150ms] object-cover"
            src="/jonny%20church%20pics/DSC03169.JPG"
            alt="Candid moment at church"
            width={760}
            height={520}
            sizes="(min-width: 1024px) 20vw, 30vw"
          />
        </div>

        <div className="absolute right-0 top-20 hidden w-[28%] min-w-[210px] md:block">
          <Image
            className="hero-float [animation-delay:300ms] object-cover"
            src="/jonny%20church%20pics/DSC03381.JPG"
            alt="Cinematic church frame"
            width={880}
            height={640}
            sizes="(min-width: 1024px) 24vw, 34vw"
          />
        </div>

        <div className="absolute right-0 top-[45%] hidden w-[20%] min-w-[170px] md:block">
          <Image
            className="hero-float [animation-delay:450ms] object-cover"
            src="/jonny%20church%20pics/C6493T01.JPG"
            alt="Artistic portrait in church"
            width={660}
            height={900}
            sizes="(min-width: 1024px) 19vw, 28vw"
          />
        </div>

        <div className="relative mx-auto w-[88%] max-w-[460px] min-w-[250px] sm:max-w-[520px] md:w-[45%] md:max-w-[600px]">
          <Image
            className="hero-main fade-up object-cover"
            src="/jonny%20church%20pics/DSC03534.JPG"
            alt="Hero portrait in church"
            priority
            width={980}
            height={1320}
            sizes="(min-width: 1024px) 42vw, (min-width: 640px) 60vw, 78vw"
          />
          <p className="fade-up mt-5 mx-auto w-fit relative left-6 sm:left-10 md:left-12 text-center text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#6E6A64] [animation-delay:450ms] sm:mt-6 sm:text-[0.76rem] sm:tracking-[0.3em]">
            PHOTOGRAPHY + VIDEOGRAPHY FOR WEDDINGS, FAMILIES, AND BRANDS
          </p>
        </div>

      </div>
    </section>
  );
}
