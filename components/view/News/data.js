import dynamic from "next/dynamic";

const IconTelegram = dynamic(() => import("icons/Social/IconTelegram.svg"), {
  ssr: false,
});
const IconWhatsapp = dynamic(() => import("icons/Social/IconWhatsapp.svg"), {
  ssr: false,
});
const IconTwiter = dynamic(() => import("icons/Social/IconTwiter.svg"), {
  ssr: false,
});
const IconFacebook = dynamic(() => import("icons/Social/IconFacebook.svg"), {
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
      <IconTelegram className="dark:[&>*]:fill-[#2860E6] scale-90 sm:scale-100" />
    ),
    title: "تلگرام",
    value: "3.6k",
    href: "https://t.me/ariapay",
  },

  {
    icon: (
      <IconYoutube className="dark:[&>*]:fill-[#fff] scale-90 sm:scale-100" />
    ),
    href: "https://www.youtube.com/channel/UCCoJEao2WNpfdxSxkK9N2Bg",
    title: "یوتیوب",
    value: "186 Sub",
  },

  {
    icon: (
      <IconInstagram className="dark:[&>*]:fill-[#2860E6] scale-90 sm:scale-100" />
    ),
    href: "https://www.instagram.com/ariapay.me",
    title: "اینستاگرام",
    value: "28k",
  },
];
