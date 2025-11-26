import { NextResponse } from "next/server";

export function middleware(req) {
  const { pathname } = req.nextUrl;

  // اگر مسیر دارای اسلش‌های اضافی باشد
  if (pathname.includes("//")) {
    // کاهش تمام اسلش‌های تکراری به یک اسلش
    const newPathname = pathname.replace(/\/+/g, "/");

    // به مسیر صحیح ریدایرکت کن
    return NextResponse.redirect(`${req.nextUrl.origin}${newPathname}`);
  }

  // ادامه پردازش درخواست
  return NextResponse.next();
}
