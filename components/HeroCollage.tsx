import Image from "next/image";

export function HeroCollage() {
  return (
    <section id="home" className="hero-wrap mx-auto mt-12 max-w-[1180px] px-6 sm:mt-16">
      <div className="relative pb-12 sm:pb-16 md:min-h-[760px] md:pb-20 lg:min-h-[860px]">
        <div className="absolute left-0 top-20 hidden w-[24%] min-w-[190px] md:block">
          <Image
            className="hero-float object-cover"
            src="/placeholders/hero-side-1.jpg"
            alt="TODO: Replace with documentary lifestyle photograph"
            width={720}
            height={980}
            sizes="(min-width: 1024px) 22vw, 35vw"
          />
        </div>

        <div className="absolute bottom-6 left-[13%] hidden w-[22%] min-w-[180px] md:block">
          <Image
            className="hero-float [animation-delay:150ms] object-cover"
            src="/placeholders/hero-side-2.jpg"
            alt="TODO: Replace with intimate in-home moment"
            width={760}
            height={520}
            sizes="(min-width: 1024px) 20vw, 30vw"
          />
        </div>

        <div className="absolute right-0 top-20 hidden w-[28%] min-w-[210px] md:block">
          <Image
            className="hero-float [animation-delay:300ms] object-cover"
            src="/placeholders/hero-side-3.jpg"
            alt="TODO: Replace with black-and-white cinematic frame"
            width={880}
            height={640}
            sizes="(min-width: 1024px) 24vw, 34vw"
          />
        </div>

        <div className="absolute right-0 top-[45%] hidden w-[20%] min-w-[170px] md:block">
          <Image
            className="hero-float [animation-delay:450ms] object-cover"
            src="/placeholders/hero-side-4.jpg"
            alt="TODO: Replace with layered artistic portrait"
            width={660}
            height={900}
            sizes="(min-width: 1024px) 19vw, 28vw"
          />
        </div>

        <div className="relative mx-auto w-[88%] max-w-[460px] min-w-[250px] sm:max-w-[520px] md:w-[45%] md:max-w-[600px]">
          <Image
            className="hero-main fade-up object-cover"
            src="/placeholders/hero-main.jpg"
            alt="TODO: Replace with Jonny's hero image or showreel poster frame"
            priority
            width={980}
            height={1320}
            sizes="(min-width: 1024px) 42vw, (min-width: 640px) 60vw, 78vw"
          />
        </div>

        <div className="mx-auto mt-6 max-w-[22ch] md:absolute md:right-[7%] md:top-[56%] md:mx-0 md:mt-0 md:max-w-[320px] lg:max-w-[440px]">
          <h1 className="fade-up text-center font-[family-name:var(--font-serif)] text-3xl leading-[0.98] text-[var(--accent)] [animation-delay:250ms] sm:text-5xl md:text-left lg:text-6xl">
            Cinematic stories for modern love and legacy.
          </h1>
        </div>

        <p className="fade-up mt-12 text-center text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#6E6A64] [animation-delay:450ms] sm:mt-14 sm:text-[0.76rem] sm:tracking-[0.3em]">
          PHOTOGRAPHY + VIDEOGRAPHY FOR WEDDINGS, FAMILIES, AND BRANDS
        </p>
      </div>
    </section>
  );
}
