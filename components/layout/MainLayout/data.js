import dynamic from "next/dynamic";

export const dataNavLinks = [
  {
    text: "لیست خدمات",
    child: true,
  },
  {
    text: "بلاگ",
    child: true,
  },
  {
    text: "تماس با ما",
    href: "/contact-us",
  },
];

const IconTelegram = dynamic(() => import("icons/Social/IconTelegram.svg"), {
  ssr: false,
});
const IconWhatsapp = dynamic(() => import("icons/Social/IconWhatsapp.svg"), {
  ssr: false,
});
const IconInstagram = dynamic(() => import("icons/Social/IconInstagram.svg"), {
  ssr: false,
});
const IconYoutube = dynamic(() => import("icons/Social/IconYoutube.svg"), {
  ssr: false,
});

export const dataSocial = [
  {
    icon: (
      <IconTelegram className="dark:[&>*]:fill-[#fff] scale-90 sm:scale-100" />
    ),
    href: "https://t.me/ariapay",
  },
  {
    icon: (
      <IconYoutube className="dark:[&>*]:fill-[#fff] scale-90 sm:scale-100" />
    ),
    href: "https://www.youtube.com/channel/UCCoJEao2WNpfdxSxkK9N2Bg",
  },
  {
    icon: (
      <IconInstagram className="dark:[&>*]:fill-[#fff] scale-90 sm:scale-100" />
    ),
    href: "https://www.instagram.com/ariapay.me",
  },
];

export const dataLinksFooter = [
  {
    title: "برترین خدمات",
    list: [
      {
        text: "بلاگ",
        href: "/blog",
      },
      {
        text: "اخبار",
        href: "/news",
      },
      {
        text: "تماس با ما",
        href: "/contact-us",
      },
      {
        text: "سوالات متداول",
        href: "/faqs",
      },
      {
        text: "قوانین و شرایط",
        href: "/terms-and-conditions",
      },
    ],
  },
  {
    title: "پیوند ها",
    list: [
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
    ],
  },
];

const IconEmail = dynamic(() => import("icons/IconEmail.svg"), { ssr: false });
const IconPhone = dynamic(() => import("icons/IconPhone.svg"), { ssr: false });
const IconTelegramOutline = dynamic(() => import("icons/IconTelegram.svg"), {
  ssr: false,
});

export const dataContact = [
  {
    icon: (
      <IconEmail className="dark:[&>*]:stroke-[#fff] scale-[0.8] sm:scale-100" />
    ),
    key: "ایمیل:",
    value: "info(a)ariapay.me",
    href: "mailto:info(a)ariapay.me",
  },
  {
    icon: (
      <IconPhone className="dark:[&>*]:stroke-[#fff] scale-[0.8] sm:scale-100" />
    ),
    key: "شماره تماس:",
    value: "021284256",
    href: "tel:021284256",
  },
  {
    icon: (
      <IconTelegramOutline className="dark:[&>*]:stroke-[#fff] scale-[0.8] sm:scale-100" />
    ),
    key: "ایدی تلگرام:",
    value: "ariapay_support@",
    href: "https://t.me/ariapay_support",
  },
];

export const listImagesFooter = [
  {
    image: "/images/services-images/footer1.jpg",
    text: "وایز",
  },
  {
    image: "/images/services-images/footer2.jpg",
    text: "paypal",
  },
  {
    image: "/images/services-images/footer3.jpg",
    text: "ویزا کارت",
  },
  {
    image: "/images/services-images/footer4.jpg",
    text: "پرداخت",
  },
];
