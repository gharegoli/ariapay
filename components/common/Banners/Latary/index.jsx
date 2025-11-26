import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"));

function BannerLatary() {
  return (
    <section className="max-w-[1196px] mx-auto px-5 mt-4 sm:mt-32 fade-in">
      <div className="center-between flex-col 2md:flex-row rounded-[19px] bg-[#234E8D] relative h-[508px] 2md:h-[287px] px-5 2md:pr-16 gap-y-10 pl-5 2md:pl-0 ">
        <Image
          src="/images/shape-lines.webp"
          alt="shape-lines"
          width={300}
          height={200}
          layout="responsive"
          className="absolute top-0 left-0 lg:min-w-full h-[640px]  2md:max-h-[295px] rounded-lg opacity-[0.07] select-none pointer-events-none min-w-[1100px] object-cover max-h-full"
          objectFit="cover"
        />

        <div className="2md:max-w-[55%] xl:max-w-none fade-in  py-5 md:py-10">
          <div className="font-bold text-[22px] sm:text-[30px] text-[#fff]">
            ثبت نام لاتاری 2024
          </div>
          <div className="text-xs sm:text-[15px] text-justify text-[#fff] my-[22px] max-w-[504px] leading-[23px] sm:leading-[33px]">
            جهت خرید اشتراک تلگرام پرمیوم وارد حساب کاربری خود شوید، سرویس
            مربوطه را سفارش دهید و در کمترین زمان تحویل بگیرید.
          </div>
          <Link
            href="/dv-lottery-register"
            title="ثبت سفارش"
            className="full-center text-[#2E5D9C] gap-2 sm:gap-2.5 rounded-lg w-[147px] sm:w-[160px] h-[46px] sm:h-12 bg-[#FEFEFE] glass hover:opacity-90 text-[15px] sm:text-base"
          >
            ثبت سفارش
            <IconArrowLeft className="[&>path]:stroke-[#2E5D9C]" />
          </Link>
        </div>
        {/* image  */}
        <div className="relative origin-bottom 2md:origin-left translate-x-0 sm:translate-x-0 2md:min-h-full">
          <Image
            src="/images/line-stars-shap-whitee.webp"
            alt="shape-lines"
            width={528}
            height={387}
            layout="fixed"
            className="animate-pulse min-w-[295px] 2md:min-w-[528px] min-h-[245px] 2md:min-h-[387px] max-w-[295px] 2md:max-w-[528px] max-h-[245px] 2md:max-h-[387px] object-cover"
            objectFit="cover"
          />
          <Image
            src="/images/usa-latary.webp"
            alt="shape-lines"
            width={195}
            height={195}
            layout="fixed"
            className="absolute top-6 right-5 2md:right-12 lg:right-12 animate-bounce max-w-[99px] max-h-[99px] 2md:max-w-[195px] 2md:max-h-[195px]"
          />
          <Image
            src="/images/man-latary.webp"
            alt="shape-lines"
            width={410}
            height={410}
            layout="fixed"
            className="absolute bottom-0 left-0 2md:left-12 lg:left-12 translate-y-[-0px] sm:translate-y-[-20px] md:translate-y-[-60px] 2md:translate-y-[-49px] lg:translate-y-[-49px] object-cover min-w-[295px] min-h-[295px] max-w-[295px] max-h-[295px] 2md:min-w-[410px] 2md:min-h-[410px] 2md:max-w-[410px] 2md:max-h-[410px]"
          />
        </div>
      </div>
    </section>
  );
}

export default BannerLatary;
