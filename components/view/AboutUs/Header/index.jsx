import Breadcrumb from "components/common/Breadcrumb";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});
const IconFaq = dynamic(() => import("icons/IconFaq.svg"), {
  ssr: false,
});

function Header({ data }) {
  if (!data) return null;

  return (
    <header className="bg-[#EAF0FF] dark:bg-[#091D4E] w-full pt-12 sm:pt-6 relative pb-3 -mt-3">
      <div className="z-10 absolute top-4 left-2/4 -translate-x-2/4 ma x-w-[1359px] w-full">
        <Breadcrumb list={[{ text: "درباره ما", href: "#" }]} />
      </div>
      <div className="container fade-in flex items-center justify-between min-h-[473px] gap-x-10 gap-y-5 flex-col lg:flex-row">
        <div className="w-full lg:w-[58%] order-last lg:order-first pb-10 lg:pb-0">
          <div className="flex justify-center flex-col h-full">
            <h1 className="text-[#323232] dark:text-[#EFEFEF] font-bold text-[19px] sm:text-[32px] text-center sm:text-start">
              {data?.tag_title}
            </h1>
            <p className="text-xs sm:text-[15px] text-[#383838] dark:text-[#E4E4E4] leading-[25px] sm:leading-[27px] mt-1 sm:mt-4 lg:mt-[37px] text-justify   lg:max-w-[665px]">
              {data["tag_ description"]}
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-[18px] sm:gap-[22px] mt-6 sm:mt-[37px]">
              <Link
                href="/contact-us"
                target="_blank"
                className="full-center text-[#fff] font-semibold w-[138px] sm:w-[150px] h-12 sm:h-12 rounded-md sm:rounded-lg bg-[#2860E6] gap-2 sm:gap-2.5 hover:opacity-80 text-sm sm:text-base"
              >
                تماس با ما
                <IconArrowLeft className="[&>path]:stroke-[#fff] scale-90 sm:scale-100" />
              </Link>
              <Link
                href="/faqs"
                target="_blank"
                className="full-center text-[#323232] dark:text-[#E3E3E3] font-semibold w-[156px] sm:w-[180px] h-12 sm:h-12 rounded-lg gap-2 sm:gap-2.5 hover:opacity-80 text-sm sm:text-base"
              >
                سوالات متداول
                <IconFaq className="[&>*]:stroke-[#2860E6] scale-90 sm:scale-100" />
              </Link>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-[41%] order-first lg:order-last">
          <div className="flex items-center justify-center lg:justify-end h-full">
            <Image
              src="/images/about-us-dark.png"
              alt="بیش‌تر از یک شرکت فناورانه هستیم."
              width={534}
              height={325}
              layout="fixed"
              className="dark:hidden max-w-[294px] sm:max-w-[534px] object-cover"
              objectFit="cover"
              loading="eager"
            />
            <Image
              src="/images/about-us-light.png"
              alt="بیش‌تر از یک شرکت فناورانه هستیم."
              width={614}
              height={453}
              layout="fixed"
              className="hidden dark:block max-w-[294px] sm:max-w-[534px] object-cover"
              objectFit="cover"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
