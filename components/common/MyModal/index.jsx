import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useEffect } from "react";
import AddIcon from "../addIcon";
import classes from "hooks/classes";
import dynamic from "next/dynamic";
const IconClose = dynamic(() => import("icons/IconClose.svg"), { ssr: false });

export default function MyModal({
  open,
  handelClose,
  title,
  maxWidth = "510px",
  children,
}) {
  useEffect(() => {
    if (typeof window != "undefined") {
      const html = document.querySelector("html");

      if (open) {
        html.classList.add("modal");
      } else if (open) {
        html.classList.remove("modal");
      }
      return () => {
        html.classList.remove("modal");
      };
    }
  }, [open]);

  return (
    <>
      <Transition appear show={open} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-[100000000]"
          onClose={handelClose}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0  bg-[#00000057]" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="min-h-full flex items-end sm:items-center justify-center sm:px-5 sm:pb-4">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-full sm:translate-y-0"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-full sm:translate-y-0"
              >
                <Dialog.Panel
                  className={classes(
                    `w-full transform overflow-visible bg-white align-middle transition-medium rounded-b-none sm:rounded-b-[10px] rounded-t-[10px] rounded-[18px] pb-5 pt-7 px-5 sm:p-[25px] sm:my-6`
                  )}
                  style={{ maxWidth }}
                >
                  <div className="center-between">
                    <span className="text-title text-[17px] sm:text-xl font-bold">
                      {title}
                    </span>
                    <button
                      className="rounded-full full-center w-[29px] sm:w-[37px] h-[35px] hover:opacity-80"
                      onClick={handelClose}
                    >
                      <AddIcon>
                        <IconClose className="scale-95 [&>path]:stroke-title" />
                      </AddIcon>
                    </button>
                  </div>
                  {children}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
