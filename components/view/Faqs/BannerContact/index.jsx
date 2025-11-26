import dynamic from "next/dynamic";
import Image from "next/image";

const IconContact = dynamic(() => import("icons/IconContact.svg"), {
  ssr: false,
});

function BannerContact() {
  return (
    <div className="fade-in container mt-10 sm:mt-14 sm:-mb-8">
      <div className="center-between rounded-lg px-1 sm:px-9 py-4 sm:py-6 min-h-[158px] full-center relative overflow-hidden bg-[#EBF1FF] dark:bg-[#0D2050] flex-col 2md:flex-row gap-y-3 sm:gap-y-7">
        <Image
          src="/images/shape-lines-light.webp"
          alt="شیپ"
          width={70}
          height={70}
          layout="responsive"
          className="absolute top-0 left-0 min-w-full max-h-full object-cover opacity-[0.02] select-none pointer-events-none"
          objectFit="cover"
        />
        <div className="center gap-3 sm:gap-[28px] w-full 2md:w-fit">
          <IconContact className="scale-50 sm:scale-100" />
          <div>
            <div className="text-[#292929] dark:text-[#E5E5E5] font-semibold text-[15px] sm:text-[23px]">
              اگر سوالی دیگری دارید با ما تماس بگیرید
            </div>
            <div className="text-[#292929] dark:text-[#E5E5E5] text-xs sm:text-[18px] mt-3 sm:mt-[20px]">
              آریاپی مثل یک هم تیمی هوای شما را دارد.
            </div>
          </div>
        </div>
        <div className="w-full 2md:w-fit">
          <div className="text-[#292929] dark:text-[#F1F1F1] font-bold text-[17px] sm:text-[23px] text-center sm:text-end">
            021284256
          </div>
          <div className="text-[#292929] dark:text-[#F1F1F1] text-sm sm:text-[18px] mt-2.5 sm:mt-[14px] text-center sm:text-end">
            پشتیبانی شبانه‌روزی و مانیتورینگ ۲۴/۷
          </div>
        </div>
      </div>
    </div>
  );
}

export default BannerContact;
