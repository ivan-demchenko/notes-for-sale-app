import { Elysia } from "elysia";
import { html } from '@elysiajs/html';
import { staticPlugin } from '@elysiajs/static'
import { indexPage } from "./views";

const app = new Elysia()
  .use(staticPlugin())
  .use(html())
  .get("/", () => indexPage())
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
