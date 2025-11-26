import classes from "hooks/classes";
import dynamic from "next/dynamic";

const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);

function Pagination({ total_pages, currentPage, setPage }) {
  const renderPagination = () => {
    const pages = [];

    // اگر تعداد صفحات کمتر یا مساوی 4 باشد، نمایش تمام صفحات
    if (total_pages <= 4) {
      for (let i = 1; i <= total_pages; i++) {
        pages.push(i);
      }
      return pages.map((page, index) => (
        <button
          onClick={() => setPage(page)}
          key={index}
          className={classes(
            page === currentPage
              ? "bg-primary dark:bg-[#2860E6] text-[#fff]"
              : "text-[#767676] dark:text-[#fff] text-[18px] font-semibold",
            "w-[39px] h-[38px] rounded-[7px] full-center hover:opacity-80"
          )}
          title="مشاهده"
        >
          {" "}
          {page}
        </button>
      ));
    }

    // در صورتی که کاربر در صفحات اول باشد
    if (currentPage < 3) {
      for (let i = 1; i <= 3; i++) {
        pages.push(i);
      }
      pages.push("...");
      pages.push(total_pages);
    }

    // در صورتی که کاربر در صفحات آخر باشد
    else if (currentPage > total_pages - 2) {
      pages.push(1);
      pages.push("...");
      for (let i = total_pages - 2; i <= total_pages; i++) {
        pages.push(i);
      }
    }

    // در غیر این صورت، کاربر در وسط صفحات است
    else {
      pages.push(1);
      pages.push("...");
      for (let i = currentPage - 1; i <= currentPage + 1; i++) {
        pages.push(i);
      }
      pages.push("...");
      pages.push(total_pages);
    }

    return pages.map((page, index) => (
      <button
        onClick={() => setPage(page)}
        key={index}
        className={classes(
          page === currentPage
            ? "bg-primary dark:bg-[#2860E6] text-[#fff]"
            : "text-[#767676] dark:text-[#fff] text-[18px] font-semibold",
          "w-[39px] h-[38px] rounded-[7px] full-center hover:opacity-80"
        )}
        title="مشاهده"
      >
        {page}
      </button>
    ));
  };

  return (
    <div className="fade-in full-center mt-10 gap-4 lg:pr-16">
      <button
        className={classes(
          "w-[39px] h-[38px] rounded-[7px] full-center hover:opacity-80"
        )}
        title="قبلی"
        disabled={currentPage === 1}
      >
        <IconBottom className="-rotate-90 dark:[&>path]:stroke-[#FFFFFF]" />
      </button>
      {renderPagination()}
      <button
        className={classes(
          "w-[39px] h-[38px] rounded-[7px] full-center hover:opacity-80"
        )}
        title="بعدی"
        disabled={currentPage === total_pages}
      >
        <IconBottom className="rotate-90 dark:[&>path]:stroke-[#FFFFFF]" />
      </button>
    </div>
  );
}

export default Pagination;
