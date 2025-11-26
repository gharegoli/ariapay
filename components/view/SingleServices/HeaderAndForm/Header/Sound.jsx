import classes from "hooks/classes";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const IconPlayRounded = dynamic(
  () => import("components/view/SingleServices/icons/IconPlayRounded.svg"),
  {
    ssr: false,
  }
);
const IconPuase = dynamic(
  () => import("components/view/SingleServices/icons/IconPuase.svg"),
  {
    ssr: false,
  }
);

function generateArray() {
  let arr = [];
  while (arr.length < 25) {
    let randomNum = Math.floor(Math.random() * (23 - 9 + 1)) + 9;
    arr.push(randomNum);
  }
  return arr;
}

const dataLinePodcast = generateArray();

function Sound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audio = useRef();

  const handelPlay = () => {
    if (isPlaying) {
      audio.current.pause();
    } else {
      audio.current.play();
    }
    setIsPlaying((c) => !c);
  };

  useEffect(() => {
    const music = audio.current;
    let timeSlice = music.duration / dataLinePodcast?.length;
    let beforeLoopNumber = 0;

    const updateProgress = () => {
      const loopNumber = Math.round(music.currentTime / timeSlice);
      const lines = document.querySelectorAll(".line");

      if (beforeLoopNumber !== loopNumber) {
        lines.forEach((e, i) => {
          e.style.background = "#D9D9D9";
        });

        for (let i = 0; i < loopNumber; i++) {
          lines[i].style.background = "#2860E6";
        }
        beforeLoopNumber = loopNumber;
      }
    };

    music.addEventListener("timeupdate", updateProgress);

    return () => {
      music.removeEventListener("timeupdate", updateProgress);
    };
  }, []);

  const handelEnd = () => {
    audio.current.currentTime = 0;
    setIsPlaying(false);
    const lines = document.querySelectorAll(".line");

    lines.forEach((e) => {
      e?.classList?.remove("active");
    });
  };

  const handelMove = (index) => {
    let timeSlice = audio.current.duration / dataLinePodcast?.length;

    audio.current.currentTime = timeSlice * (index + 1);
  };

  return (
    <div className="full-center gap-1.5 sm:gap-[14px] shadow-[0px_3.96px_24.87px_0px_#00000012] sm:shadow-[0px_7px_44px_0px_#00000012] bg-[#fff] dark:bg-[#152C64] w-full max-w-[290px] sm:max-w-[418px] h-[35px] sm:h-[54px] absolute bottom-0 left-2/4 -translate-x-2/4 translate-y-[65%] z-10">
      <span className="text-xs sm:text-[15px] font-semibold dark:text-[#fff] ">
        گوش دهید !
      </span>
      <button
        title={isPlaying ? "توقف پادکست" : "شروع پادکست"}
        onClick={handelPlay}
      >
        {isPlaying ? (
          <IconPuase className="scale-[0.8] sm:scale-100" />
        ) : (
          <IconPlayRounded className="scale-[0.8] sm:scale-100" />
        )}
      </button>
      <div className="center gap-[3px] sm:gap-[5px]" dir="ltr">
        {dataLinePodcast?.map((e, i) => (
          <i
            key={i}
            className={classes(
              `scale-[0.8] sm:scale-100 cursor-pointer w-1 bg-[#D9D9D9] rounded-[3px] block hover:opacity-80 line`
            )}
            onClick={() => handelMove(i)}
            style={{
              height: `${e}px`,
            }}
          ></i>
        ))}
      </div>
      <audio
        src={"/sounds/11 - Man Az To Nemitarsam.mp3"}
        ref={audio}
        hidden
        onEnded={handelEnd}
        id="podcast-home"
      />
    </div>
  );
}

export default Sound;
