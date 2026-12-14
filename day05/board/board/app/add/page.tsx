"use client";

import Btn from "@/src/Btn";
import { useRouter } from "next/navigation";
import AddBoard from "./AddBoard";
import { useState } from "react";

type TVal = {
  name: string;
  title: string;
  plot: string;
};

const addPlot = () => {
  const router = useRouter();
  const [values, setValues] = useState<TVal>({
    name: ``,
    title: ``,
    plot: ``,
  });

  const send = async () => {
    const data = await fetch(`http://localhost:3001/addBoard`, {
      method: `POST`,
      headers: { "content-type": `application/json` },
      body: JSON.stringify(values),
    }).then((res) => res.json());
    console.log(data);
    if (!data.success) alert(`서버 연결 실패`);
    else {
      alert(`방명록 생성 완료!`);
      router.push(`/`);
      router.refresh();
    }
  };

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
              send();
            }}
          />
        </div>
      </section>
      <hr className={`border-2`} />
      <section
        className={`w-full max-w-5xl h-fit px-15 mt-10 mx-auto flex flex-col gap-y-5`}
      >
        <AddBoard
          func={(valId: number, val: string) => {
            setValues((prev) => {
              switch (valId) {
                case 0:
                  return { ...prev, name: val };

                case 1:
                  return { ...prev, title: val };

                case 2:
                  return { ...prev, plot: val };
              }
              return prev;
            });
          }}
        />
      </section>
    </>
  );
};

export default addPlot;
