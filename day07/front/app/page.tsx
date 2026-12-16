"use client";

import Link from "next/link";
import { useState, useEffect, use } from "react";

type TUser = { id: number; menu: string; date: string };
type TLogin = { id: string; pass: string };

const Home = () => {
  const [loginVals, setLoginVals] = useState<TLogin>({ id: ``, pass: `` });
  const [isLogin, setIsLogin] = useState<boolean>(false);
  const [menus, setMenus] = useState<any>([]);

  useEffect(() => {
    const fetchMenus = async () => {
      const data = await fetch(`http://localhost:3001/donchicken`, {
        credentials: "include",
      }).then((res) => res.json());
      if (!data.meta.success)
        setMenus((prev: any) => {
          return [];
        });
      else {
        // setIsLogin((prev) => true);
        setMenus((prev: any) => {
          return [...data.data];
        });
      }
    };
    fetchMenus();
  }, [isLogin]);

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className={`text-black text-2xl font-bold`}>MySite</div>
          <div className="flex items-center gap-2">
            {!isLogin ? (
              <>
                <input
                  type="text"
                  placeholder="아이디"
                  className="h-9 w-40 rounded-lg border border-gray-300 px-3 text-gray-700 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  onChange={(e) => {
                    setLoginVals((prev) => {
                      return { ...prev, id: e.target.value };
                    });
                  }}
                />
                <input
                  type="password"
                  placeholder="비밀번호"
                  className="h-9 w-40 rounded-lg border border-gray-300 px-3 text-gray-700 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  onChange={(e) => {
                    setLoginVals((prev) => {
                      return { ...prev, pass: e.target.value };
                    });
                  }}
                />
                <button
                  className="h-9 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700 active:scale-95"
                  onClick={async (e) => {
                    const data = await fetch(`http://localhost:3001/login`, {
                      method: `POST`,
                      headers: {
                        "content-type": `application/json; charset=utf-8`,
                      },
                      credentials: `include`,
                      body: JSON.stringify(loginVals),
                    }).then((res) => res.json());
                    console.log(data);
                    if (data.meta.success) setIsLogin((prev) => true);
                  }}
                >
                  로그인
                </button>
              </>
            ) : (
              <button
                className={`p-3 border rounded-lg`}
                onClick={async (e) => {
                  const data = await fetch(`http://localhost:3001/me`, {
                    method: `GET`,
                    headers: {
                      "content-type": `application/json; charset=utf-8`,
                      cookie: JSON.stringify({ userId: 1 }),
                    },
                  }).then((res) => res.json());
                  console.log(data);
                }}
              >
                쿠키 확인
              </button>
            )}
          </div>
        </div>
      </header>
      <main
        className={`w-full max-w-6xl h-full flex flex-col px-10 mx-auto mt-10`}
      >
        <Link href={`/signup`} className={`border rounded p-3 mx-auto`}>
          회원가입
        </Link>
        <h1 className={`text-3xl font-bold ml-10 my-8`}>돈치킨 메뉴</h1>
        <section className={`flex flex-col gap-y-5`}>
          {isLogin ? (
            menus
              .sort((a: TUser, b: TUser) => (a.id < b.id ? 1 : -1))
              .map((menu: TUser) => {
                return (
                  <div key={menu.id} className={`flex flex-col gap-y-2`}>
                    <div>{menu.date.slice(0, 10)}</div>
                    <div>{menu.menu}</div>
                  </div>
                );
              })
          ) : (
            <></>
          )}
        </section>
      </main>
    </>
  );
};

export default Home;
