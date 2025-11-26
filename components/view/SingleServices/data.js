import dynamic from "next/dynamic";

const IconGaranti = dynamic(
  () => import("components/view/SingleServices/icons/IconGaranti.svg"),
  {
    ssr: false,
  }
);
const IconPrice = dynamic(
  () => import("components/view/SingleServices/icons/IconPrice.svg"),
  {
    ssr: false,
  }
);
const IconTime = dynamic(
  () => import("components/view/SingleServices/icons/IconTime.svg"),
  {
    ssr: false,
  }
);
const IconTop = dynamic(
  () => import("components/view/SingleServices/icons/IconTop.svg"),
  {
    ssr: false,
  }
);

export const dataCardAriapay = [
  {
    icon: <IconGaranti className="dark:[&>*]:stroke-[#fff]" />,
    text: "سفارش آسان و فوری",
    des: "تمام سفارشات خود در آریاپی را تنها با چند کلیک ساده و فوری ثبت کنید.",
  },
  {
    icon: <IconPrice className="dark:[&>*]:stroke-[#fff]" />,
    text: "کارمزد شفاف و رقابتی",
    des: "کمترین کارمزد پرداخت را با شفافیت کامل و بدون هزینه مخفی تجربه کنید.",
  },
  {
    icon: <IconTop className="dark:[&>*]:stroke-[#fff]" />,
    text: "ضمانت بازگشت وجه",
    des: "با خیال راحت پرداخت کنید؛ وجه شما در صورت مشکل بازگشت داده می‌شود.",
  },
  {
    icon: <IconTime className="dark:[&>*]:stroke-[#fff]" />,
    text: "پشتیبانی ۲۴ ساعته",
    des: "تیم پشتیبانی همیشه در دسترس است تا پاسخگوی سریع سؤالات شما باشد.",
  },
];
