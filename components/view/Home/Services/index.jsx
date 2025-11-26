import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import dataListServices from "./data";

const IconBone = dynamic(() => import("icons/IconBone.svg"), { ssr: false });
const IconLearn = dynamic(() => import("icons/IconLearn.svg"), { ssr: false });

const IconAi = dynamic(
  () => import("components/view/Home/icons/services/IconAi.svg"),
  {
    ssr: false,
  }
);
const IconEqmat = dynamic(
  () => import("components/view/Home/icons/services/IconEqamat.svg"),
  { ssr: false }
);
const IconGift = dynamic(
  () => import("components/view/Home/icons/services/IconGift.svg"),
  { ssr: false }
);
const IconIphone = dynamic(
  () => import("components/view/Home/icons/services/IconIfpne.svg"),
  { ssr: false }
);
const IconMony = dynamic(
  () => import("components/view/Home/icons/services/IconMony.svg"),
  { ssr: false }
);
const IconPaypal = dynamic(
  () => import("components/view/Home/icons/services/IconPaypal.svg"),
  { ssr: false }
);
const IconPhone = dynamic(
  () => import("components/view/Home/icons/services/IconPhone.svg"),
  { ssr: false }
);
const IconTelegram = dynamic(
  () => import("components/view/Home/icons/services/IconTelegram.svg"),
  { ssr: false }
);
const IconVerify = dynamic(
  () => import("components/view/Home/icons/services/IconVerify.svg"),
  { ssr: false }
);
const IconVisa = dynamic(
  () => import("components/view/Home/icons/services/IconVisa.svg"),
  { ssr: false }
);

function Services() {
  return (
    <>
      <section className="container mt-0 sm:mt-[35px] md:mt-0 fade-in  hidden md:block">
        <div className="flex items-center mb-6">
          <div className="bg-primary rounded-[3px] w-[14px] h-[14px]"></div>
          <h2 className=" text-title leading-[21px] md:leading-[32px] text-base md:text-[25px] font-medium md:font-bold mr-2 md:mr-5">
            خدمات آریاپی
          </h2>
        </div>
        <div className="colums-services grid-cols-12 gap-5 grid">
          <div className="col-span-6 md:col-span-4 lg:col-span-3">
            <Link
              href="/cash-paypal"
              className="block rounded-lg card bg-white dark:bg-[0D2050] col-span-3"
            >
              <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                <IconPaypal />
                نقد کردن دلار پی پال
              </div>
              <p className="des mt-3">
                تبدیل دلار پی پال و نقد کردن درآمد پی پال paypal برای کاربران
                ایرانی با کمترین کارمزد توسط آریاپی
              </p>
              <Image
                src="/images/shape-column1.webp"
                width="136"
                height="77"
                className="shape-bottom-left"
                alt="TITLE"
                layout="fixed"
                sizes="13vw"
              />
            </Link>
            <Link
              href="/buy-account-chatgpt"
              className="block rounded-lg card bg-white dark:bg-[0D2050] card-row-large col-span-3 mt-5"
            >
              <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                <IconAi />
                هوش مصنوعی{" "}
              </div>
              <p className="des mt-3">
                خدمات هوش مصنوعی ما شامل خرید اکانت ChatGPT PLUS و یا سایر
                پلتفرم ها برای شماست
              </p>
              <Image
                src="/images/shape-column3.webp"
                width="163"
                height="124"
                className="shape-bottom-left"
                layout="fixed"
                alt="title"
                sizes="10vw"
                prefix={true}
                loading="eager"
              />
            </Link>
            <Link
              href="/residence-in-dubai"
              className="block rounded-lg card bg-white dark:bg-[0D2050] height-small col-span-3 mt-5"
            >
              <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                <IconEqmat className="[&>*]:stroke-primary" />
                اخذ اقامت امارات{" "}
              </div>
              <p className="des mt-3">
                اخز اقامت امارات بصورت ثبت شرکت ویا خرید ملک در کمتر از 15 روز
                همراه افتتاح حساب بانکی در امارات
              </p>
            </Link>
          </div>
          <div className="col-span-6 md:col-span-4 lg:col-span-3">
            <Link
              href="/visa-card-services"
              className="block rounded-lg card bg-white dark:bg-[0D2050] col-span-3"
            >
              <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                <IconVisa className="[&>*]:stroke-primary" />
                خرید ویزا کارت{" "}
              </div>
              <p className="des mt-3">
                خرید ویزا کارت مجازی برای پرداخت در 90 درصد سایت های خارجی،
                همچنین این کارت ها قابل شارژ مجدد توسط مجموعه آریاپی میباشد.
              </p>
            </Link>
            <Link
              href="/gift-card"
              className="block rounded-lg card bg-white dark:bg-[0D2050] height-small col-span-3 mt-240px"
            >
              <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                <IconGift className="[&>*]:stroke-primary" />
                خرید گیفت کارت{" "}
              </div>
              <p className="des mt-3">
                امروزه گیفت کارت ها در برنامه های مختلف بسیار کارآمد هستند، شما
                در آریاپی می‌توانید گیفت کارت ارزان تهیه کنید
              </p>
            </Link>
          </div>
          <div className="col-span-12 md:col-span-4 lg:col-span-3 flex items-start justify-between gap-5 md:block">
            <Link
              href="/virtual-number"
              className="block rounded-lg card bg-white dark:bg-[0D2050] col-span-3 large-card"
            >
              <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                <IconPhone className="[&>*]:stroke-primary" />
                خرید شماره مجازی
              </div>
              <p className="des mt-3">
                خرید شماره مجازی ارزان برای ثبت نام در سایت های خارجی و یا
                پلتفرم های پیام رسان
              </p>
              <Image
                src="/images/shape-column2.webp"
                width="193"
                height="256"
                className="shape-bottom-center hidden md:block"
                layout="fixed"
                alt="title"
                sizes="20vw"
              />
            </Link>
            <Link
              href="/telegram-premium/"
              className="block rounded-lg card bg-white dark:bg-[0D2050] height-small card-margin-in-large col-span-3"
            >
              <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                <IconTelegram className="[&>*]:stroke-primary" />
                خرید تلگرام پرمیوم
              </div>
              <p className="des mt-3">
                دریافت تیک آبی تلگرام یا همان تلگرام پرمیوم در کمتر از 2 ساعت
                برای شما با تمام امکانات
              </p>
            </Link>
          </div>
          <div className="col-span-12 lg:col-span-3 hidden lg:block">
            <Link
              href="/create-and-verify-binance-account"
              className="block rounded-lg card bg-white dark:bg-[0D2050] col-span-3"
            >
              <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                <IconVerify />
                وریفای بایننس (Binance){" "}
              </div>
              <p className="des mt-3">
                احراز هویت و رفع محدودیت کامل بایننس در کمترین زمان با تیم با
                تجربه ما
              </p>
            </Link>
            <Link
              href="/apple-id"
              className="block rounded-lg card bg-white dark:bg-[0D2050] col-span-3 mt-5"
            >
              <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                <IconIphone />
                خرید اپل آیدی Apple ID{" "}
              </div>
              <p className="des mt-3">
                خرید اپل آیدی ارزان و معتبر بر روی ایمیل شخصی شما با سوالات
                امنیتی
              </p>
              <Image
                src="/images/shape-column4.webp"
                width="136"
                height="77"
                className="shape-bottom-left mx-2 mb-2"
                layout="fixed"
                alt="title"
                sizes="10vw"
              />
            </Link>
            <Link
              href="/application-fee"
              className="block rounded-lg card bg-white dark:bg-[0D2050] height-small col-span-3 mt-5"
            >
              <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                <IconMony className="[&>*]:stroke-primary" />
                پرداخت های دانشجویی{" "}
              </div>
              <p className="des mt-3">
                اخز اقامت امارات بصورت ثبت شرکت ویا خرید ملک در کمتر از 15 روز
                همراه افتتاح حساب بانکی در امارات
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mt-0 sm:mt-[35px] md:mt-0 fade-in md:hidden">
        <div className="flex items-center mb-6">
          <div className="bg-primary rounded-[3px] w-[14px] h-[14px]"></div>
          <h2 className=" text-title leading-[21px] md:leading-[32px] text-base md:text-[25px] font-medium md:font-bold mr-2 md:mr-5">
            خدمات آریاپی
          </h2>
        </div>

        <Swiper
          modules={[Autoplay]}
          pagination={false}
          slidesPerView={"auto"}
          spaceBetween={19}
          navigation={false}
          slidesPerGroup={1}
          loop={false}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          centeredSlides={false}
          centerInsufficientSlides={false}
          centeredSlidesBounds={false}
          dir="rtl"
          speed={1100}
          breakpoints={{
            0: {
              slidesPerView: 1.3,
              spaceBetween: 19,
            },
            767: {
              slidesPerView: 2,
              spaceBetween: 19,
            },
          }}
          className="colums-services "
        >
          {dataListServices?.map((e, i) => (
            <SwiperSlide key={i}>
              <Link
                href={e?.href}
                className="block rounded-lg card bg-white dark:bg-[0D2050] col-span-12 snap-center"
              >
                <div className="text-blue-500 text-title text-[20px] flex items-center gap-2">
                  {e?.icon}
                  {e?.title}
                </div>
                <p className="des mt-3">{e?.des}</p>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
}

export default Services;
