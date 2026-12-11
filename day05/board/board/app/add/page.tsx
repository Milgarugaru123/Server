"use client";

import Btn from "@/src/Btn";
import { useRouter } from "next/navigation";
import AddBoard from "./AddBoard";

const addPlot = () => {
  const router = useRouter();
  return (
    <>
      <section
        className={`w-full max-w-6xl h-fit px-30 mx-auto mt-20 mb-10 flex justify-between items-end gap-y-10`}
      >
        <h2
          className={`text-fuchsia-400 text-6xl font-bold text-nowrap pointer-events-none`}
        >
          방명록 작성
        </h2>
        <div className={``}>
          <Btn
            desc={`방명록 업로드`}
            func={() => {
              router.push(`/`);
            }}
          />
        </div>
      </section>
      <hr className={`border-2`} />
      <section
        className={`w-full max-w-5xl h-fit px-15 mt-20 mx-auto flex flex-col gap-y-5`}
      >
        <AddBoard />
      </section>
    </>
  );
};

export default addPlot;
