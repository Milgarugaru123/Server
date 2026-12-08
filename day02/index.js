import fs from "node:fs/promises";

const menuStr = `목살 제육볶음, 매콤소스 순살돈까스, 햄 로제 파스타`;
await fs.writeFile(`돈치킨 메뉴.txt`, menuStr, `utf-8`);
