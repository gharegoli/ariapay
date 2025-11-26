import MainLayout from "components/layout/MainLayout";
import Image from "next/image";
import Link from "next/link";

function PageNotFound() {
  return (
    <MainLayout>
      <main className="full-center min-h-[80vh] flex-col">
        <Image
          src="/images/404-page.png"
          alt="صفحه یافت نشد"
          layout="fixed"
          width={350}
          height={350}
          className="dark:hidden"
        />
        <Image
          src="/images/404-page-light.png"
          alt="صفحه یافت نشد"
          layout="fixed"
          width={350}
          height={350}
          className="hidden dark:block"
        />
        <div className="text-xl text-title font-semibold mb-5 -mt-5">
          صفحه مورد نظر شما پیدا نشد
        </div>
        <Link
          href="/"
          className="full-center w-[120px] h-[40px] bg-primary text-[#fff] rounded-[4px] hover:opacity-80"
        >
          بازگشت به خانه
        </Link>
      </main>
    </MainLayout>
  );
}

export default PageNotFound;
