import React from "react";
import Links from "./Links";
import Image from "next/image";
import {
  dataContact,
  dataLinksFooter,
  dataSocial,
  listImagesFooter,
} from "../data";
import Link from "next/link";
import dynamic from "next/dynamic";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"));

function Footer() {
  return (
    <>
      <Links />
      <footer className="relative pt-12 pb-7 sm:py-16 overflow-hidden bg-[#fff] dark:bg-[#0D2050]">
        {/* <Image
          src="/images/shape-lines-light.webp"
          alt="shape-lines"
          width={300}
          height={250}
          layout="responsive"
          className="absolute top-0 left-0 min-w-full min-h-full object-cover select-none pointer-events-none opacity-[0.015] dark:hidden"
          objectFit="cover"
        />
        <Image
          src="/images/shape-lines.webp"
          alt="shape-lines"
          width={300}
          height={250}
          layout="responsive"
          className="absolute top-0 left-0 min-w-full min-h-full object-cover select-none pointer-events-none opacity-[0.02] hidden dark:block"
          objectFit="cover"
        /> */}
        {/* head  */}
        <div className="container">
          <div className="center-between flex-col sm:flex-row gap-y-[36px]">
            <Image
              src="/images/logo-light.webp"
              alt="Ariapay"
              width={159}
              height={32}
              layout="fixed"
              className="hidden dark:block max-w-[147px] sm:max-w-[159px]"
            />
            <Image
              src="/images/logo.webp"
              alt="Ariapay"
              width={159}
              height={32}
              layout="fixed"
              className="dark:hidden max-w-[147px] sm:max-w-[159px]"
            />
            <div className="center gap-[21px] sm:gap-[25px]">
              {dataSocial?.map((e, i) => (
                <Link
                  aria-label="مشاهده"
                  href={e?.href}
                  key={i}
                  className="hover:opacity-80"
                  target="_blank"
                  rel="nofollow"
                >
                  {e.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
        {/* main  */}
        <div className="grid grid-cols-12 gap-y-[22px] sm:gap-y-[40px] gap-x-[63px] container my-[32px]">
          <div className="col-span-12 md:col-span-6 lg:col-span-4 flex justify-center flex-col">
            <div className="text-[#3D3D3D] dark:text-[#EDEDED] font-bold text-[18px] text-center sm:text-start max-w-[90vw]">
              درباره آریاپی
            </div>
            <p className="text-justify text-[#3F3F3F] dark:text-[#CACACA] text-xs leading-[20px] md:max-w-[430px] my-4 max-w-[90vw]">
              ما، آریاپی را برای برطرف کردن نیازهای مختلفی که در تجارت بین الملل
              و خدمات ارزی وجود داشت، راه اندازی کردیم و به عنوان سایتی فعال در
              زمینه پرداخت و خدمات ارزی شناخته می شویم. ما با استفاده کردن از
              کارشناسان با تجربه ای که در زمینه پرداخت های بین المللی فعالیت
              دارند، بستری را فراهم کردیم که با آن بتوانیم با ایجاد یک تجربه
              کاربری ساده خدمات ارزی گسترده ای را در اختیار تمامی مشتریان خود
              قرار دهیم.
            </p>
          </div>
          {dataLinksFooter?.map((e, i) => (
            <div className="hidden md:block col-span-3 lg:col-span-2" key={i}>
              <div className="text-[#2860E6] dark:text-[#E6E6E6] font-bold text-[18px] mb-[19px]">
                {e?.title}
              </div>
              <ul className="flex flex-col gap-[19px]">
                {e?.list?.map((e, i) => (
                  <li key={i} className="">
                    <Link
                      aria-label="مشاهده"
                      className="text-[#565656] dark:text-[#AFAFAF] text-sm font-semibold center gap-[7px] group"
                      href={e?.href}
                    >
                      <i className="block group-hover:w-5 w-[5px] h-[5px] bg-[#2860E6] dark:bg-[#E6E6E6] rounded-full"></i>
                      {e?.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {/* email and services  */}
          <div className="col-span-12 sm:hidden">
            <div className="w-full max-w-[90vw]">
              <div className="mt-[22px] sm:hidden">
                <div className="text-center text-[#2F303D] dark:text-[#fafafa] font-bold text-xs mb-3">
                  برترین خدمات
                </div>
                <div className="center-between mb-3">
                  {dataLinksFooter[1]?.list?.slice(0, 3)?.map((e, i) => (
                    <Link
                      key={i}
                      aria-label={e?.text}
                      href={e?.href}
                      className="text-[#575863] dark:text-[#f5f5f5] text-[11px] center gap-[7px]"
                    >
                      <i className="block w-[5px] h-[5px] bg-[#6F7AE6] rounded-full"></i>
                      {e?.text}
                    </Link>
                  ))}
                </div>
                <div className="center-between mb-3">
                  {dataLinksFooter[1]?.list?.slice(3, 6)?.map((e, i) => (
                    <Link
                      key={i}
                      aria-label={e?.text}
                      href={e?.href}
                      className="text-[#575863] dark:text-[#f5f5f5] text-[11px] center gap-[7px]"
                    >
                      <i className="block w-[5px] h-[5px] bg-[#6F7AE6] rounded-full"></i>
                      {e?.text}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="w-full max-w-[90vw]">
              <div className="mt-[22px] sm:hidden">
                <div className="text-center text-[#2F303D] dark:text-[#fafafa] font-bold text-xs mb-3">
                  پیوند ها
                </div>
                <div className="center-between mb-3">
                  {dataLinksFooter[0]?.list?.slice(0, 3)?.map((e, i) => (
                    <Link
                      key={i}
                      aria-label={e?.text}
                      href={e?.href}
                      className="text-[#575863] dark:text-[#f5f5f5] text-[11px] center gap-[7px]"
                    >
                      <i className="block w-[5px] h-[5px] bg-[#6F7AE6] rounded-full"></i>
                      {e?.text}
                    </Link>
                  ))}
                </div>
                <div className="center-between mb-3">
                  {dataLinksFooter[0]?.list?.slice(3, 6)?.map((e, i) => (
                    <Link
                      key={i}
                      aria-label={e?.text}
                      href={e?.href}
                      className="text-[#575863] dark:text-[#f5f5f5] text-[11px] center gap-[7px]"
                    >
                      <i className="block w-[5px] h-[5px] bg-[#6F7AE6] rounded-full"></i>
                      {e?.text}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-4 flex justify-center flex-col max-w-[90vw]">
            <div className="text-[#545454] dark:text-[#F8F8F8] font-bold text-[18px] mb-6 hidden sm:block">
              ارتباط با ما
            </div>
            <div className="flex flex-col gap-[14px] sm:gap-[22px]">
              {dataContact?.map((e, i) => (
                <div key={i} className="center-between">
                  <div className="center gap-[6px] sm:gap-[13px] text-[#575757] dark:text-[#D9D9D9] font-semibold text-[11px] sm:text-sm">
                    {e?.icon}
                    {e?.key}
                  </div>
                  <Link
                    href={e?.href}
                    target="_blank"
                    className="text-[#424242] dark:text-[#D3D3D3] font-bold text-[11px] sm:text-sm"
                  >
                    {e?.value}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* last section  */}
        <div className="center-between flex-col-reverse md:flex-row w-full container">
          <div className="w-full">
            <p className="text-[#363636] dark:text-[#B6B6B6] text-[10px] sm:text-sm mt-[26px] text-center sm:text-start">
              کليه حقوق محصولات و محتوای اين سایت متعلق به آریاپی می باشد و هر
              گونه کپی برداری از محتوا و محصولات سایت غیر مجاز و بدون رضایت
              ماست.
            </p>
          </div>
          <div className="center gap-2.5 sm:gap-[11px]">
            {listImagesFooter?.map((e, i) => (
              <Image
                key={i}
                src={e?.image}
                alt={e?.text}
                width={79}
                height={80}
                layout="fixed"
                className="hover:opacity-80 max-w-[73px] sm:max-w-[79px] rounded-md"
              />
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
