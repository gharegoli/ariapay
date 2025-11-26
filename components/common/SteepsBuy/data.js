import dynamic from "next/dynamic";

const IconOne = dynamic(
  () => import("components/common/SteepsBuy/Icons/IconOne.svg"),
  {
    ssr: false,
  }
);
const IconTwo = dynamic(
  () => import("components/common/SteepsBuy/Icons/IconTwo.svg"),
  {
    ssr: false,
  }
);
const IconThree = dynamic(
  () => import("components/common/SteepsBuy/Icons/IconThree.svg"),
  {
    ssr: false,
  }
);

const dataSteeps = [
  {
    title: "انتخاب سرویس مد نظر",
    icon: (
      <IconOne className="[&>*]:stroke-[#1C274C] group-hover:[&>*]:stroke-[#fff] scale-90 2md:scale-100 dark:[&>*]:stroke-[#fff]" />
    ),
  },
  {
    title: "پرداخت سرویس",
    icon: (
      <IconTwo className="[&>*]:stroke-[#1C274C] group-hover:[&>*]:stroke-[#fff] scale-90 2md:scale-100 dark:[&>*]:stroke-[#fff]" />
    ),
  },
  {
    title: "آماده سازی سرویس",
    icon: (
      <IconThree className="[&>*]:stroke-[#1C274C] group-hover:[&>*]:stroke-[#fff] scale-90 2md:scale-100 dark:[&>*]:stroke-[#fff]" />
    ),
  },
  {
    title: "تحویل سفارش",
    icon: (
      <IconOne className="[&>*]:stroke-[#1C274C] group-hover:[&>*]:stroke-[#fff] scale-90 2md:scale-100 dark:[&>*]:stroke-[#fff]" />
    ),
  },
];

export default dataSteeps;
