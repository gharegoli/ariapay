import Breadcrumb from "components/common/Breadcrumb";
import Image from "next/image";
import Search from "./Search";

function Header() {
  return (
    <header className="bg-[#E3ECFF] dark:bg-[#091D4E] w-full -mt-0 pt- relative pb-3 z-10">
      <div className="z-10 absolute top-1 left-2/4 -translate-x-2/4 max-w-[1359px] w-full">
        <Breadcrumb list={[{ text: "آموزش های آریاپی", href: "#" }]} />
      </div>
      <div className="container fade-in grid grid-cols-12 min-h-[473px]">
        <div className="col-span-12 lg:col-span-6 order-last lg:order-first pb-10 lg:pb-0">
          <div className="flex justify-center flex-col h-full">
            <h1 className="text-[#363636] dark:text-[#F8F8F8] font-semibold text-[19px] sm:text-[29px] text-center sm:text-start">
              آموزش های تخصصی و عمومی آریاپی
            </h1>
            <p className="text-xs sm:text-[15px] text-[#585858] dark:text-[#E4E4E4] leading-[25px] sm:leading-[23px] mt-1 sm:mt-4 lg:mt-[22px] text-justify ">
              در دنیای دیجیتال امروزی، آموزش و یادگیری مداوم یکی از مهم‌ترین
              عوامل موفقیت است. با پیشرفت سریع فناوری و تغییرات مداوم در
              حوزه‌های مالی، کسب‌وکارهای دیجیتال و تکنولوژی، آگاهی از روش‌ها و
              ابزارهای جدید امری ضروری محسوب می‌شود. در بخش آموزش‌های آریاپی،
              تلاش شده است تا محتوای تخصصی و کاربردی در زمینه‌های مختلف مالی و
              فناوری، به شکلی ساده و قابل‌فهم در اختیار کاربران قرار گیرد. ما در
              آریاپی بر این باوریم که دسترسی آسان به آموزش‌های مفید، می‌تواند
              مسیر موفقیت را برای کاربران هموار کند. به همین دلیل، مطالب آموزشی
              به‌گونه‌ای طراحی شده‌اند که هم مبتدیان و هم افراد حرفه‌ای بتوانند
              از آن‌ها بهره ببرند و مهارت‌های موردنیاز خود را در زمینه‌هایی
              مانند پرداخت‌های بین‌المللی، مدیریت دارایی‌های دیجیتال و
              کسب‌وکارهای آنلاین توسعه دهند. با مطالعه و دنبال کردن این
              آموزش‌ها، شما می‌توانید بدون نیاز به واسطه، امور مالی و دیجیتالی
              خود را مدیریت کنید و از خدمات بین‌المللی با بالاترین سطح امنیت و
              کارایی بهره‌مند شوید.
            </p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 order-first lg:order-last">
          <div className="flex items-center justify-center lg:justify-end h-full">
            <Image
              src="/images/learn.png"
              alt="آموزش های تخصصی و عمومی آریاپی"
              width={614}
              height={453}
              layout="fixed"
              className="dark:hidden"
              loading="eager"
              priority={true}
            />
            <Image
              src="/images/learn-dark.png"
              alt="آموزش های تخصصی و عمومی آریاپی"
              width={614}
              height={453}
              layout="fixed"
              className="hidden dark:block"
              loading="eager"
              priority={true}
            />
          </div>
        </div>
      </div>
      <Search />
    </header>
  );
}

export default Header;
