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

export const dataSocial = [
  {
    icon: (
      <IconTelegram className="dark:[&>*]:fill-[#658DEC] scale-90 sm:scale-100 " />
    ),
    href: "https://telegram.me/share/url",
  },
  {
    icon: (
      <IconWhatsapp className="dark:[&>*]:fill-[#658DEC] scale-90 sm:scale-100 " />
    ),
    href: "https://api.whatsapp.com/send?text=",
  },
  {
    icon: (
      <IconTwiter className="dark:[&>*]:fill-[#658DEC] scale-90 sm:scale-100 " />
    ),
    href: "https://twitter.com/intent/tweet?url=",
  },
  {
    icon: (
      <IconFacebook className="dark:[&>*]:fill-[#658DEC] scale-90 sm:scale-100 " />
    ),
    href: "https://www.facebook.com/sharer/sharer.php?u=",
  },
  {
    icon: (
      <IconInstagram className="dark:[&>*]:fill-[#658DEC] scale-90 sm:scale-100 " />
    ),
    href: "https://t.me/share/url?url=",
  },
];
