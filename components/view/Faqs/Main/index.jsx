import Faqs from "components/common/FaqsAndComments/Faqs";
import classes from "hooks/classes";
import useFetcher from "hooks/useFetcher";
import Image from "next/image";
import { useEffect, useState } from "react";
import useSWR from "swr";

function Main() {
  const { get } = useFetcher();
  const { data } = useSWR("theme-options/service", get);
  const [tabActive, setTabActive] = useState(null);
  const listSWR = useSWR(tabActive && `faq/${tabActive}`, get);

  useEffect(() => {
    if (data?.data) {
      setTabActive(data?.data[0]?.linked_service_id);
    }
  }, [data]);

  return (
    <section className="container mt-5 sm:mt-[34px] relative">
      <div className="fade-in bg-[#F5F5F5] dark:bg-[#152C64] rounded-lg overflow-auto none-scroll w-fit max-w-full -mb-3">
        <div className="center min-w-fit gap-2 sm:gap-[23px] px-2 sm:px-3 h-[49px] sm:h-[63px]">
          {data?.data?.map((e, i) => (
            <button
              key={i}
              onClick={() => setTabActive(e?.linked_service_id)}
              className={classes(
                tabActive === e?.linked_service_id
                  ? "px-9 sm:px-[49px]  bg-[#E5EBFB] text-[#2860E6] dark:bg-[#2860E6] dark:text-[#fff]"
                  : "px-5 sm:px-[49px] hover:bg-[#e6e6e6] dark:hover:bg-[#143583] dark:text-[#DCDCDC] text-[#323232]",
                "h-[35px] sm:h-[45px] rounded-md sm:rounded-lg min-w-fit text-sm sm:text-[19px]"
              )}
            >
              {e?.title_fr}
            </button>
          ))}
        </div>
      </div>
      {listSWR?.data?.length ? (
        <Faqs showHead={false} list={listSWR?.data} />
      ) : (
        <div className="full-center flex-col">
          <Image
            src="/images/feail-payment.png"
            alt="لیست خالی میباشد"
            width={400}
            height={370}
          />
          <div className="text-title font-semibold text-2xl text-center -mt-6">
            لیست خالی میباشد
          </div>
        </div>
      )}
    </section>
  );
}

export default Main;
