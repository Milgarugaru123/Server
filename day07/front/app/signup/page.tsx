"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const inputStyle =
  "h-11 w-full rounded-lg border border-gray-300 px-3 text-gray-600 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

const labelStyle = "mb-1.5 block text-sm font-medium text-gray-700";

const page = () => {
  const router = useRouter();
  const [values, setValues] = useState({ id: ``, pass: ``, email: `` });

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg shadow-gray-200/60">
        <h2 className="mb-1 text-2xl font-bold text-gray-900">회원가입</h2>
        <p className="mb-8 text-sm text-gray-500">
          정보를 입력하고 가입을 완료하세요.
        </p>

        <div className="space-y-5">
          <div>
            <label htmlFor="userId" className={labelStyle}>
              아이디
            </label>
            <input
              id="userId"
              name="userId"
              type="text"
              placeholder="아이디를 입력하세요"
              className={inputStyle}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, id: e.target.value }));
              }}
            />
          </div>

          <div>
            <label htmlFor="password" className={labelStyle}>
              비밀번호
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="8자 이상 입력하세요"
              className={inputStyle}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, pass: e.target.value }));
              }}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelStyle}>
              이메일
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="example@email.com"
              className={inputStyle}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, email: e.target.value }));
              }}
            />
          </div>

          <button
            type="submit"
            className="mt-2 h-11 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
            onClick={async (e) => {
              const res = await fetch(`http://localhost:3001/users`, {
                method: `POST`,
                headers: { "content-type": `application/json` },
                body: JSON.stringify(values),
              }).then((res) => res.json());
              if (!res.meta.success) alert(res.data);
              else {
                alert(res.data);
                router.push(`/`);
                router.refresh();
              }
            }}
          >
            가입하기
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          이미 계정이 있나요?{" "}
          <span className="font-medium text-blue-600 cursor-pointer">
            상단에서 로그인
          </span>
        </p>
      </div>
    </main>
  );
};

export default page;
