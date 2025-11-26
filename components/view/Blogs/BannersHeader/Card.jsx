import classes from "hooks/classes";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const IconWrite = dynamic(() => import("icons/IconWrite.svg"), { ssr: false });
const IconDate = dynamic(() => import("icons/IconDate.svg"), { ssr: false });

function Card({ data }) {
  return (
    <Link
      href={`${data?.link}`}
      className={classes(
        "rounded-[14px] md:rounded-[19px] shadow-[0px_7px_44px_0px_#00000012] relative overflow-hidden mb-[14px] md:mb-5 group block h-[260px] sm:h-[350px] md:h-[500px]"
      )}
    >
      <Image
        src={data?.image_full}
        alt={data?.title}
        width={200}
        height={200}
        layout="responsive"
        className="absolute top-0 left-0 object-cover min-h-full min-w-full group-hover:scale-110"
        priority={true}
        loading="eager"
        sizes={
          data?.size === "small"
            ? "(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 40vw"
            : "(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 60vw"
        }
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
          <div
            className={classes(
              " text-[#fff] font-semibold bg-primary py-[5px] md:py-2 rounded-[9px]",
              data?.size === "small"
                ? "px-2 md:px-[11px] text-[11px] md:text-sm"
                : "px-2 md:px-[14px] text-[11px] md:text-[17px]"
            )}
          >
            {data?.categories[0]?.title}
          </div>
        ) : null}
        <div
          className={classes(
            data?.size === "small"
              ? "text-[15px] md:text-xl leading-[23px] md:leading-[31px] my-2.5 md:my-[14px]"
              : "text-[15px] md:text-[30px] leading-[23px] md:leading-[46px] my-2.5 md:my-[18px]",
            "font-semibold text-[#fff] "
          )}
        >
          {data?.title}
        </div>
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
        </div>{" "}
      </div>
    </Link>
  );
}

export default Card;
