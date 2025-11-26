import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const IconLocation = dynamic(() => import("icons/IconLocation.svg"), {
  ssr: false,
});

function Map() {
  return (
    <section className="fade-in max-w-[1359px] md:px-5 mx-auto w-full">
      <div className="w-full bg-[#EBF1FF] dark:bg-[#0D2050] md:rounded-lg py-9 md:min-h-[512px] px-4 md:px-9 full-center flex-col">
        <div className="flex items-start md:items-center justify-between w-full flex-col md:flex-row gap-y-3">
          <h3 className="text-[#2860E6] dark:text-[#fff] font-bold text-sm md:text-[26px]">
            <span className="text-[#323232] dark:text-[#fff]">آدرس</span> دفتر
            آریاپی در مشهد
          </h3>
          <div className="center text-[#323232] dark:text-[#ECECEC] text-sm md:text-[18px] font-bold gap-0.5 md:gap-3 ml-1 translate-x-3">
            <IconLocation className="dark:[&>*]:stroke-[#ECECEC] scale-75 md:scale-100" />
            خراسان رضوی - مشهد - مجتمع کیان سنتر 2
          </div>
        </div>
        <div className="center-between mt-4 md:mt-[27px] gap-[50px] w-full">
          <div className="pr-16 pt-10 hidden md:block">
            <Image
              src="/images/map-element.png"
              alt="نقشه"
              width={236}
              height={256}
              layout="fixed"
              className=" animate-bounce"
            />
            <Image
              src="/images/map-circle.png"
              alt="Circle"
              width={239}
              height={62}
              layout="fixed"
              className="animate-pulse dark:hidden"
            />
            <Image
              src="/images/map-circle-dark.png"
              alt="Circle dark"
              width={239}
              height={62}
              layout="fixed"
              className="animate-pulse hidden dark:block"
            />
          </div>
          <Link
            title="مشاهده"
            aria-label="آدرس آریاپی در گوگل مپ"
            href="https://goo.gl/maps/Brt1CrCiKi5bshsu5"
            className="hover:opacity-80 w-full center-end"
            target="_blank"
          >
            <Image
              src="/images/map.png"
              alt="آدرس آریاپی"
              width={70}
              height={50}
              layout="responsive"
              className="min-w-full max-w-full md:min-w-[500px] md:max-w-[500px] lg:min-w-[795px] lg:max-w-[795px] dark:hidden"
              quality={100}
            />
            <Image
              src="/images/map-dark.png"
              alt="آدرس آریاپی"
              width={70}
              height={50}
              layout="responsive"
              className="md:min-w-[500px] md:max-w-[500px] lg:min-w-[795px] lg:max-w-[795px] hidden dark:block"
              quality={100}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Map;
