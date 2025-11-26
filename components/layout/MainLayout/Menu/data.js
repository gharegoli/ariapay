import dynamic from "next/dynamic";

const IconServices = dynamic(() => import("../icons/IconServices.svg"), {
  ssr: false,
});
const IconPrice = dynamic(() => import("../icons/IconPrice.svg"), {
  ssr: false,
});
const IconCard = dynamic(() => import("../icons/IconCard.svg"), { ssr: false });
const IconBlog = dynamic(() => import("../icons/IconBlog.svg"), { ssr: false });
const IconPhone = dynamic(() => import("../icons/IconPhone.svg"), {
  ssr: false,
});

export const dataMenu = [
  {
    text: "لیست خدمات",
    href: "#",
    icon: <IconServices className="dark:[&>*]:stroke-[#fff]" />,
    child: [
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
    ],
  },
  {
    text: "پرداخت های بین المللی",
    href: "#",
    icon: <IconPrice className="dark:[&>*]:stroke-[#fff]" />,
    child: [
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
    ],
  },
  {
    text: "کارت های بانکی",
    href: "#",
    icon: <IconCard className="dark:[&>*]:stroke-[#fff]" />,
    child: [
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
    ],
  },
  {
    text: "کارت های بانکی",
    href: "#",
    icon: <IconCard className="dark:[&>*]:stroke-[#fff]" />,
    child: [
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
    ],
  },
  {
    text: "بلاگ",
    href: "#",
    icon: <IconBlog className="dark:[&>*]:stroke-[#fff]" />,
    child: [
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
      {
        text: "خدمت 1",
        href: "#",
      },
    ],
  },
  {
    text: "تماس با ما",
    href: "#",
    icon: <IconPhone className="dark:[&>*]:stroke-[#fff]" />,
  },
];
