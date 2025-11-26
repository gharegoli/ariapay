import dynamic from "next/dynamic";

const IconEmail = dynamic(() => import("icons/ContactUs/IconEmail.svg"), {
  ssr: false,
});
const IconMap = dynamic(() => import("icons/ContactUs/IconMap.svg"), {
  ssr: false,
});
const IconPhone = dynamic(() => import("icons/ContactUs/IconPhone.svg"), {
  ssr: false,
});

export const dataCards = [
  {
    icon: <IconEmail className="dark:[&>*]:stroke-[#fff]" />,
    title: "Info@ariapay.me",
    key: "آدرس ایمیل ما",
    value: "ارسال ایمیل",
  },
  {
    icon: <IconMap className="dark:[&>*]:stroke-[#fff]" />,
    title: "خراسان رضوی - مشهد - مجتمع کیان سنتر 2",
    key: "آدرس شرکت",
    value: "مشاهده روی نقشه",
  },
  {
    icon: (
      <IconPhone className="dark:[&>*]:fill-[#fff] dark:[&>*]:stroke-[#fff]" />
    ),
    title: "021284256",
    key: "شماره تماس",
    value: "برقراری تماس",
  },
];
