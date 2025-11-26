import React, { useState } from "react";
import Header from "./Header";
import CardLearn from "../Learns/SliderLearns/Card";
import Pagination from "components/common/Pagination";
import useFetcher from "hooks/useFetcher";
import useSWR from "swr";
import { useRouter } from "next/router";

function CategoryLearnsPage() {
  const [page, setPage] = useState(1);
  const { get } = useFetcher();
  const { query } = useRouter();
  const { data } = useSWR(
    `list/trainings?page=${page}${
      query?.category ? `&term_id=${query?.category}` : ""
    }${
      query?.term_slug
        ? `&term_slug=${query?.term_slug}&term_taxonomy=category-trainings`
        : ""
    }`,
    get
  );

  return (
    <>
      <Header />
      <main className="grid grid-cols-12 mt-32 container gap-y-[22px] sm:gap-y-[27px] gap-x-[18px] z-[1] sticky">
        {data?.posts?.map((e, i) => (
          <div
            key={e?.id}
            className="col-span-12 sm:col-span-6 2md:col-span-4 xl:col-span-3"
          >
            <CardLearn data={e} />
          </div>
        ))}
      </main>
      <Pagination
        setPage={setPage}
        currentPage={page}
        total_pages={data?.total_pages}
      />
    </>
  );
}

export default CategoryLearnsPage;
