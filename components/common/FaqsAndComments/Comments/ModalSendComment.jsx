import MyModal from "components/common/MyModal";
import Input from "components/view/ContactUs/Form/Input";
import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
import { useState } from "react";

const IconUser = dynamic(() => import("icons/IconUser.svg"), { ssr: false });

function ModalSendComment({ open, setOpen, post_id }) {
  const [formData, setFormData] = useState({ author: "", content: "" });
  const { post } = useFetcher();

  const onChangeInput = (event) => {
    const { id, value } = event?.target;
    setFormData((c) => ({ ...c, [id]: value }));
  };

  const handelCreateComment = (event) => {
    event?.preventDefault();

    post("add-comment", { ...formData, post_id }, () => {
      setFormData({ author: "", content: "" });
      setOpen(false);
    });
  };

  return (
    <MyModal open={open} handelClose={() => setOpen(false)} title="ارسال نظر">
      <form onSubmit={handelCreateComment} className="mt-7">
        <Input
          id={"author"}
          icon={<IconUser className="[&>*]:stroke-title" />}
          label={"نام و نام خانوادگی"}
          placeholder={" نام و نام خانوادگی خود را وارد نمایید..."}
          value={formData?.author}
          onChange={onChangeInput}
        />
        <div className="mt-7">
          <label
            htmlFor={"message"}
            className="text-[#242424] dark:text-[#E9E9E9] text-sm sm:text-[15px]"
          >
            پیام
          </label>
          <div className="center border border-solid border-[#D6D6D6] dark:border-[#787878] rounded-md sm:rounded-[7px] w-full] sm:h-[221px] gap-1 sm:gap-2 mt-1.5">
            <textarea
              type="text"
              className="resize-none py-2.5 px-3.5 h-full w-full bg-[#fff] bg-opacity-0 border-none outline-none placeholder:text-[#757575] text-[#272727] dark:text-[#f5f5f5] text-[13px] sm:text-base"
              placeholder={"متن دیدگاه"}
              id={"content"}
              name={"content"}
              value={formData?.content}
              onChange={onChangeInput}
            />
          </div>
        </div>
        <button
          className="full-center bg-primary text-[#fff] text-[17px] font-semibold w-full h-[59px] rounded-lg mt-7 glass hover:opacity-85"
          type="submit"
          title="ثبت نظر"
          aria-label="ثبت نظر "
        >
          ثبت نظر
        </button>
      </form>
    </MyModal>
  );
}

export default ModalSendComment;
