import Link from "next/link";

const list = [
  {
    text: "خرید شماره مجازی",
    href: "https://www.ariapay.me/virtual-number/",
  },
  {
    text: "خرید گیفت کارت",
    href: "https://www.ariapay.me/gift-card/",
  },
  {
    text: "خرید از تم فارست",
    href: "https://www.ariapay.me/buy-source-from-themeforest-envato/",
  },
  {
    text: "خرید آی پی ثابت VPS",
    href: "https://www.ariapay.me/buy-fixed-ip/",
  },
  {
    text: "خرید اپل آیدی",
    href: "https://www.ariapay.me/apple-id/",
  },
  {
    text: "خرید تلگرام پرمیوم",
    href: "https://www.ariapay.me/telegram-premium/",
  },
  {
    text: "نقد کردن دلار پی پال",
    href: "/cash-paypal",
  },
  {
    text: "خرید و فروش دلار پاییر",
    href: "/buy-and-sell-payeer",
  },
  {
    text: "کسب درآمد دلاری",
    href: "/blog/how-to-make-dollars",
  },
  {
    text: "ثبت نام لاتاری",
    href: "/dv-lottery-register",
  },
  {
    text: "افتتاح حساب وایز",
    href: "/opening-wise-account",
  },
  {
    text: "شارژ حساب وایز",
    href: "/top-up-your-wise-account",
  },
];

function Links() {
  return (
    <div className="bg-[#4C79EA] dark:bg-[#1A45AC] h-[52px] sm:h-[83px] center gap-[13px] sm:gap-[38px] pr-4 sm:pr-12 xl:pr-32 mt-10 sm:mt-20">
      <div className="center gap-[11px] sm:gap-[38px] min-w-fit">
        <div className="center text-[#fff] font-bold gap-[11px] text-xs sm:text-base">
          <i className="block w-[7px] h-[7px] bg-[#fff] rounded-full"></i>
          لینک های مفید
        </div>
      </div>
      <div className="marquee none-scroll" dir="ltr">
        <div className="marquee-content">
          {list?.map((e, i) => (
            <Link
              aria-label="مشاهده"
              key={i}
              href={e?.href}
              className="text-[#ffff] text-xs sm:text-base hover:opacity-80 px-5"
            >
              {e?.text}
            </Link>
          ))}
        </div>
        <div className="marquee-content ">
          {list?.map((e, i) => (
            <Link
              aria-label="مشاهده"
              key={i}
              href={e?.href}
              className="text-[#ffff] text-xs sm:text-base hover:opacity-80 px-5"
            >
              {e?.text}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Links;
