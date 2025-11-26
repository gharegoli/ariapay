import React from "react";
import Card from "./Card";
import classes from "hooks/classes";
import useFetcher from "hooks/useFetcher";
import useSWR from "swr";

function LastEducation({ title = "آخرین آموزش ها", mt = "mt-7", url }) {
  const { get } = useFetcher();
  const { data } = useSWR(url, get);

  return (
    <section className={classes(mt, "hidden lg:block")}>
      <h3 className="text-title text-base sm:text-[25px] font-bold center gap-1.5 sm:gap-[19px] mb-[30px]">
        <i className="block rounded-[3px] bg-[#2860E6] w-2.5 h-2.5 sm:w-3.5 sm:h-3.5"></i>
        {title}
      </h3>
      <ul>
        <li className="h-[229px] mb-[18px]">
          <Card data={{ size: "small", ...data?.posts[0] }} />
        </li>
        <li className="h-[229px]">
          <Card data={{ size: "small", ...data?.posts[1] }} />
        </li>
      </ul>
    </section>
  );
}

export default LastEducation;
