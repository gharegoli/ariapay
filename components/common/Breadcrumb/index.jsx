import classes from "hooks/classes";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Fragment } from "react";

const IconHome = dynamic(() => import("icons/IconHome.svg"), { ssr: false });
const IconLeft = dynamic(() => import("icons/IconLeft.svg"), { ssr: false });

function Breadcrumb({ list }) {
  return (
    <div className="center gap-1 sm:gap-2 container mt-3 md:mt-6 overflow-auto none-scroll fade-in">
      <Link
        href="/"
        className="min-w-fit center gap-1.5 text-[#2D2D2D] dark:text-[#CDCDCD] font-semibold text-xs sm:text-sm md:text-sm opacity-80"
      >
        <IconHome className="dark:[&>path]:stroke-[#CDCDCD] scale-75 sm:scale-90" />
        آریاپی
      </Link>
      {list?.map((e, i) => (
        <Fragment key={i}>
          <IconLeft className="[&>path]:stroke-[#CDCDCD] scale-75 sm:scale-90 min-w-fit" />
          {i === list?.length - 1 ? (
            <span
              className={classes(
                i === list?.length - 1 ? "" : "opacity-80",
                "min-w-fit text-[#2D2D2D] dark:text-[#F2F2F2] font-semibold text-xs sm:text-sm md:text-sm hover:opacity-80"
              )}
            >
              {e?.text}
            </span>
          ) : (
            <Link
              href={e?.href}
              className={classes(
                i === list?.length - 1 ? "" : "opacity-80",
                "min-w-fit text-[#2D2D2D] dark:text-[#F2F2F2] font-semibold text-xs sm:text-sm md:text-sm hover:opacity-80"
              )}
            >
              {e?.text}
            </Link>
          )}
        </Fragment>
      ))}
    </div>
  );
}

export default Breadcrumb;
