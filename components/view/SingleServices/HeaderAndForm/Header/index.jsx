import dynamic from "next/dynamic";
import Image from "next/image";
import classes from "hooks/classes";
import Breadcrumb from "components/common/Breadcrumb";
import Link from "next/link";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});
const IconFaq = dynamic(() => import("icons/IconFaq.svg"), {
  ssr: false,
});

function Header({ data }) {
  return (
    <header
      className={classes(
        "bg-[#fff] dark:bg-[#091D4E] w-full relative full-center -mt-2",
        true ? " pb-20 sm:pb-[120px] pt-[41px] sm:pt-24" : " pt-[51px] sm:pt-16"
      )}
    >
      <div className="container fade-in grid grid-cols-12 relative gap-y-9 sm:gap-y-14">
        <div className="absolute -top-8 sm:top-[-85px] right-0">
          <Breadcrumb
            list={[
              {
                text: data?.title,
                href: "#",
              },
            ]}
          />
        </div>
        <div className="col-span-12 lg:col-span-6 flex justify-center flex-col lg:pl-[30px] order-last lg:order-first">
          <h1 className="text-[#323232] dark:text-[#F0F0F0] font-bold text-[19px] sm:text-[25px] text-center sm:text-justify max-w-[588px] leading-[33px] sm:leading-[50px]">
            {data?.title}
          </h1>

          <p
            dangerouslySetInnerHTML={{
              __html: data?.custom_fields?.description_head,
            }}
            className="text-[#383838] dark:text-[#D3D3D3] text-xs sm:text-[15px] text-justify leading-[25px] mt-2.5 mb-4 sm:mb-5"
          />

          <div className="flex items-center justify-center sm:justify-start gap-[18px] sm:gap-[22px]">
            <Link
              href={
                data?.id === 220
                  ? "https://ip-sabet.me/"
                  : "https://panel.ariapay.me/user/login"
              }
              target="_blank"
              className="full-center text-[#fff] font-semibold min-w-[138px] sm:min-w-[160px] px-4 h-[41px] sm:h-12 rounded-md sm:rounded-lg bg-[#2860E6] gap-2 sm:gap-2.5 hover:opacity-80 text-sm sm:text-base"
              rel={data?.id === 220 ? "follow" : "nofollow"}
            >
              {data?.id === 220 ? "خرید آی پی ثابت " : "ثبت سفارش"}
              <IconArrowLeft className="[&>path]:stroke-[#fff] scale-90 sm:scale-100" />
            </Link>
            <Link
              href="#faqs"
              className="full-center text-[#323232] dark:text-[#E3E3E3] font-semibold w-[156px] sm:w-[180px] h-[41px] sm:h-12 rounded-lg gap-2 sm:gap-2.5 hover:opacity-80 text-sm sm:text-base"
            >
              سوالات متداول
              <IconFaq className="[&>*]:stroke-[#2860E6] scale-90 sm:scale-100" />
            </Link>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 flex items-start justify-center lg:justify-end pt-8 order-first lg:order-last">
          <div className="max-w-[589px] w-full rounded-[4px] sm:rounded-lg relative bg-primary h-[188px] sm:h-[334px]">
            {/* <div className="relative w-full h-full overflow-hidden">
              <Image
                src="/images/shape-lines.webp"
                alt="شیپ "
                layout="responsive"
                width={50}
                height={50}
                className="absolute top-0 left-0 min-w-full max-h-full max-w-full object-cover opacity-15 scale-110 z-0"
                objectFit="cover"
                priority
              />
            </div> */}
            {/* <Image
              src="/images/line-stars-shap-whitee.webp"
              alt="شیپ ستاره ها"
              width={420}
              height={339}
              layout="fixed"
              className="z-10 absolute left-2/4 bottom-0 translate-x-[-58%] animate-pulse max-w-[232px] sm:max-w-[420px]"
              quality={100}
            /> */}
            <Image
              src={data?.featured_image?.full}
              alt={data?.title}
              width={404}
              height={404}
              layout="fixed"
              className="z-10 absolute left-2/4 bottom-0 translate-x-[-50%] max-w-[228px] sm:max-w-[404px]"
              prefix={true}
              priority={true}
              sizes="(max-width: 768px) 80vw, (max-width: 1200px) 25vw, 30vw"
            />
            {/* sound  */}
            {/* <Sound /> */}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
