import { useEffect, useState } from "react";
import ItemService from "./ItemService";
import { useDispatch } from "react-redux";
import { endLoading, startLoading } from "reduxStates/SettingSite/actions";
import dynamic from "next/dynamic";
import ModalFactor from "./ModalFactor";
import SectionMyNumbers from "./SectionMyNumbers";
import CountrySection from "./CountrySection";

const IconSearch = dynamic(
  () => import("components/layout/MainLayout/icons/IconSearch.svg"),
  { ssr: false }
);

function FormVritualNumber() {
  const [getAngle, setGetAngle] = useState(1);
  const [itemSelect, setItemSelect] = useState(null);
  const [data, setData] = useState([]);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [selectData, setSelectData] = useState({ open: false });

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(startLoading());

        const response = await fetch(
          "https://panel.ariapay.me/api/wordpress-v2/virtual-number/get-services"
        );
        const result = await response.json();
        setData(result?.data);
        dispatch(endLoading());
      } catch (err) {
        dispatch(endLoading());
      }
    };

    fetchData();
  }, []);

  const filteredData = data?.filter(
    (item) =>
      item?.name_fa?.toLowerCase().includes(search.toLowerCase()) ||
      item?.name_en?.toLowerCase().includes(search.toLowerCase()) // فرض بر این است که هر آیتم دارای فیلدی به نام name باشد
  );

  console.log("itemSelect=>>>", itemSelect);

  return (
    <section className="container mt-16 -mb-4">
      <SectionMyNumbers getAngle={getAngle} />
      <div className="bg-white rounded-lg shadow-[0px_7px_44px_0px_#00000012] px-[19px] sm:px-6 py-6 mb-10">
        <div className="center-between mb-6 flex-col sm:flex-row gap-y-4">
          <h2 className="font-semibold text-xl sm:text-2xl text-title w-full">
            لیست سرویس ها
          </h2>

          <div className="border border-solid border-[#9999999f] rounded-lg w-full sm:max-w-[320px] h-[45px] center gap-2 px-4">
            <IconSearch className="scale-90 dark:[&>*]:stroke-[#fff]" />
            <input
              type="text"
              placeholder="جستجو..."
              className="w-full h-full bg-transparent border-none outline-none font-normal text-[15px] text-[#000] dark:text-[#f5f5f5]"
              value={search}
              onChange={(event) => setSearch(event?.target?.value)}
            />
          </div>
        </div>
        <ul className="grid grid-cols-12 gap-x-5 gap-y-0 max-h-[270px] sm:max-h-[350px] overflow-auto light-scroll pl-3 sm:pl-5">
          {filteredData?.map((e, i) => (
            <ItemService
              key={i}
              setItemSelect={setItemSelect}
              itemSelect={itemSelect}
              i={i}
              data={e}
            />
          ))}
        </ul>
      </div>
      <CountrySection itemSelect={itemSelect} setSelectData={setSelectData} />
      <ModalFactor
        data={selectData}
        handelClose={() => setSelectData({ open: false })}
        setGetAngle={setGetAngle}
      />
    </section>
  );
}

export default FormVritualNumber;
