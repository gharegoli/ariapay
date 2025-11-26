import classes from "hooks/classes";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const IconWrite = dynamic(() => import("icons/IconWrite.svg"), { ssr: false });
const IconDate = dynamic(() => import("icons/IconDate.svg"), { ssr: false });
const IconLearn = dynamic(() => import("icons/IconLearn.svg"), { ssr: false });

function Card({ data }) {
  return (
    <Link
      title="مشاهده"
      aria-label="مشاهده"
      href={`${data?.link}`}
      className={classes(
        data?.size === "small" ? "h-full" : "h-full",
        "rounded-[9px] shadow-[0px_7px_44px_0px_#00000012] relative overflow-hidden mb-[14px] md:mb-5 group block"
      )}
    >
      <Image
        src={data?.image_full}
        alt={data?.title}
        width={200}
        height={200}
        layout="responsive"
        className="absolute top-2/4 -translate-y-2/4 left-0 object-cover min-h-full min-w-full group-hover:scale-110 rounded-[9px]"
      />

      <div
        className={classes(
          "absolute bg-gradient-to-t from-[#0000007A] to-[#00000000] w-full h-full flex items-start justify-end flex-col",
          data?.size === "small"
            ? "px-4 md:px-6 pb-4  md:pb-5"
            : "px-4 md:px-8 pb-4 md:pb-9"
        )}
      >
        {data?.categories?.length ? (
          <div className="center text-[#fff] text-sm font-bold bg-[#00000033] rounded-[9px] px-[11px] py-[7px] absolute top-5 right-4 block w-fit gap-2.5">
            <IconLearn className="scale-90 [&>path]:stroke-[#fff]" />{" "}
            {data?.categories[0]?.title}
          </div>
        ) : null}

        <h4
          className={classes(
            data?.size === "small"
              ? "text-[15px] md:text-xl leading-[23px] md:leading-[31px] my-2.5 md:my-[14px]"
              : "text-[15px] md:text-[30px] leading-[23px] md:leading-[46px] my-2.5 md:my-[18px]",
            "font-semibold text-[#fff]"
          )}
        >
          {data?.title}
        </h4>
        <div className="center">
          <div
            className={classes(
              "center gap-1.5 md:gap-[7px] text-[#fff] dark:text-[#D3D3D3] font-semibold text-[11px]",
              data?.size === "small"
                ? "text-[11px] md:text-sm"
                : "text-[11px] md:text-base"
            )}
          >
            <IconWrite className="[&>path]:stroke-[#D3D3D3] scale-90 md:scale-100" />
            {data?.author}
          </div>
          <span className="block w-[4.5px] h-[4.5px] rounded-full bg-[#D9D9D9B2] mx-3"></span>
          <div
            className={classes(
              "center gap-1.5 md:gap-[7px] text-[#fff] dark:text-[#D3D3D3] font-semibold text-[11px]",

              data?.size === "small"
                ? "text-[11px] md:text-sm"
                : "text-[11px] md:text-base"
            )}
          >
            <IconDate className="scale-90 md:scale-100" />
            {new Date(data?.last_date)?.toLocaleDateString("fa-IR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default Card;
