import dynamic from "next/dynamic";
import Header from "./Header";
import { useState } from "react";

const FormTelegramPremium = dynamic(() => import("./Forms/TelegramPremium"), {
  ssr: false,
});
const ModalTelegramPermium = dynamic(() => import("./Modals/TelegramPermium"), {
  ssr: false,
});

const FormAppleId = dynamic(() => import("./Forms/AppleId"), {
  ssr: false,
});

const ModalAppleId = dynamic(() => import("./Modals/AppleId"), {
  ssr: false,
});

function HeaderAndForm({ data }) {
  const [openModal, setOpenModal] = useState({ open: false, type: "telegram" });

  return (
    <>
      <Header setOpenModal={setOpenModal} data={data} />
      {data?.id === 11030 && (
        <FormTelegramPremium setOpenModal={setOpenModal} data={data} />
      )}
      {data?.id === 11030 && (
        <ModalTelegramPermium
          open={openModal?.open}
          setOpen={setOpenModal}
          openModal={openModal}
          data={data}
        />
      )}
      {data?.id === 921 && (
        <FormAppleId setOpenModal={setOpenModal} data={data} />
      )}
      {data?.id === 921 && (
        <ModalAppleId
          open={openModal?.open}
          setOpen={setOpenModal}
          openModal={openModal}
          data={data}
        />
      )}
    </>
  );
}

export default HeaderAndForm;
