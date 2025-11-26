import dynamic from "next/dynamic";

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

const dataListServices = [
  {
    title: "نقد کردن دلار پی پال",
    des: `تبدیل دلار پی پال و نقد کردن درآمد پی پال paypal برای کاربران ایرانی با کمترین کارمزد توسط آریاپی

`,
    icon: <IconPaypal />,
    href: "/cash-paypal",
  },
  {
    title: "خرید ویزا کارت",
    des: `خرید ویزا کارت مجازی برای پرداخت در 90 درصد سایت های خارجی، همچنین این کارت ها قابل شارژ مجدد توسط مجموعه آریاپی میباشد.

`,
    icon: <IconAi />,
    href: "/visa-card-services",
  },
  {
    title: "خرید شماره مجازی",
    des: `خرید شماره مجازی ارزان برای ثبت نام در سایت های خارجی و یا پلتفرم های پیام رسان

`,
    icon: <IconEqmat className="[&>*]:stroke-primary" />,
    href: "/virtual-number",
  },
  {
    title: "وریفای بایننس (Binance)",
    des: `احراز هویت و رفع محدودیت کامل بایننس در کمترین زمان با تیم با تجربه ما

`,
    icon: <IconVerify />,
    href: "/create-and-verify-binance-account",
  },
  {
    title: "هوش مصنوعی",
    des: `خدمات هوش مصنوعی ما شامل خرید اکانت ChatGPT PLUS و یا سایر پلتفرم ها برای شماست

`,
    icon: <IconGift className="[&>*]:stroke-primary" />,
    href: "/buy-account-chatgpt",
  },
  {
    title: "خرید اپل آیدی Apple ID",
    des: `خرید اپل آیدی ارزان و معتبر بر روی ایمیل شخصی شما با سوالات امنیتی

`,
    icon: <IconPhone className="[&>*]:stroke-primary" />,
    href: "/apple-id",
  },
  {
    title: "اخذ اقامت امارات",
    des: `اخز اقامت امارات بصورت ثبت شرکت ویا خرید ملک در کمتر از 15 روز همراه افتتاح حساب بانکی در امارات

`,
    icon: <IconIphone />,
    href: "/residence-in-dubai",
  },
  {
    title: "خرید گیفت کارت",
    des: `امروزه گیفت کارت ها در برنامه های مختلف بسیار کارآمد هستند، شما در آریاپی می‌توانید گیفت کارت ارزان تهیه کنید

`,
    icon: <IconMony className="[&>*]:stroke-primary" />,
    href: "/gift-card",
  },
  {
    title: "خرید تلگرام پرمیوم",
    des: `دریافت تیک آبی تلگرام یا همان تلگرام پرمیوم در کمتر از 2 ساعت برای شما با تمام امکانات

`,
    icon: <IconTelegram className="[&>*]:stroke-primary" />,
    href: "/telegram-premium/",
  },
  {
    title: "پرداخت های دانشجویی",
    des: `اخز اقامت امارات بصورت ثبت شرکت ویا خرید ملک در کمتر از 15 روز همراه افتتاح حساب بانکی در امارات

`,
    icon: <IconVerify />,
    href: "/application-fee",
  },
];

export default dataListServices;
