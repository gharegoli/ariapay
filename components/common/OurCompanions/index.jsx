import { domainAddress } from "hooks/useFetcher/config";
import Image from "next/image";
import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

const imageUrls = [
  `${domainAddress}/wp-content/themes/ariapay/assets/images/2d-3.svg`,
  `${domainAddress}/wp-content/themes/ariapay/assets/images/1d-3.svg`,
  `${domainAddress}/wp-content/themes/ariapay/assets/images/3d-3.svg`,
  `${domainAddress}/wp-content/themes/ariapay/assets/images/7d-3.svg`,
  `${domainAddress}/wp-content/themes/ariapay/assets/images/5d-3.svg`,
  `${domainAddress}/wp-content/themes/ariapay/assets/images/4d-3.svg`,
  `${domainAddress}/wp-content/themes/ariapay/assets/images/6d-3.svg`,
];

function OurCompanions() {
  return (
    <section className="mt-24 sm:mt-36 slider-our-companions  fade-in">
      <div className="container">
        <h5 className="text-[23px] sm:text-[35px] font-bold text-primary dark:text-[#F6F6F6] text-center">
          همراهان ما
        </h5>
        <p className="text-[#3F3F3F] dark:text-[#B1B1B1] text-[13px] sm:text-[17px] mt-2.5 sm:mt-[14px] text-center max-w-[278px] sm:max-w-none mx-auto">
          پرداخت ارزی در سایت های دلخواه خارجی با بیشترین روش پرداخت و امنیت
          بالا
        </p>
      </div>
      <div>
        <div className="mt-7 sm:mt-[62px] relative group">
          <div className="absolute top-0 right-0 h-full w-20 z-10 bg-gradient-to-l from-[#F9F9F9] dark:from-[#061741] to-[#fff0] select-none pointer-events-none"></div>
          <div className="absolute top-0 left-0 h-full w-20 z-10 bg-gradient-to-l to-[#F9F9F9] dark:to-[#061741] from-[#fff0] select-none pointer-events-none"></div>
          <Swiper
            modules={[Autoplay]}
            pagination={false}
            slidesPerView={"auto"}
            spaceBetween={37}
            navigation={false}
            loop={true}
            allowTouchMove={false}
            autoplay={{
              delay: 0,
              disableOnInteraction: true,
              reverseDirection: true,
            }}
            centeredSlides={true}
            centerInsufficientSlides={false}
            centeredSlidesBounds={false}
            dir="rtl"
            speed={3000}
            className="marque-slider"
            breakpoints={{
              0: {
                spaceBetween: 16,
              },
              480: {
                spaceBetween: 37,
              },
            }}
          >
            {imageUrls?.map((e, i) => (
              <SwiperSlide key={i}>
                <div className="border border-dashed border-[#C6C6C6] dark:border-[#535353] rounded-[7px] sm:rounded-[10px] w-full h-[63px] sm:h-[88px] full-center">
                  <Image
                    src={e}
                    alt={`compony_${(i = 1)}`}
                    layout="fixed"
                    width={150}
                    height={50}
                    className="max-w-[107px] sm:max-w-[150px] opacity-40 dark:opacity-100 grayscale dark:grayscale-0 group-hover:grayscale-0"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default OurCompanions;
