import fs from "node:fs/promises";

const src = `./돈치킨 메뉴.txt`;
const menu = await fs.readFile(src, `utf-8`);

console.log(menu);
