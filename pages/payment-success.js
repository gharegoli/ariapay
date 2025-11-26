import MainLayout from "components/layout/MainLayout";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function PaymentSuccess() {
  return (
    <MainLayout>
      <div className="full-center flex-col" style={{ minHeight: "78vh" }}>
        <Image
          src="/images/success-payment.png"
          alt="پرداخت موفقیت آمیز بود"
          layout="responsive"
          width={200}
          height={200}
          className="max-w-[500px] dark:hidden"
        />
        <Image
          src="/images/success-payment-dark.png"
          alt="پرداخت موفقیت آمیز بود"
          layout="responsive"
          width={200}
          height={200}
          className="max-w-[500px] hidden dark:block"
        />
        <div className="text-2xl sm:text-[35px] text-center font-semibold font-pinar mt-8 mb-4 sm:mb-6 dark:text-[#fff]">
          پرداخت با موفقیت انجام شد
        </div>
        <Link
          href="/"
          title="بازگشت"
          className="bg-primary full-center w-[110px] sm:w-[120px] h-9 sm:h-10 rounded-md text-[#fff] hover:opacity-80 text-sm sm:text-base"
        >
          بازگشت با خانه
        </Link>
      </div>
    </MainLayout>
  );
}

export default PaymentSuccess;
