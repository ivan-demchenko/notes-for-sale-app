import { Elysia } from "elysia";
import { html } from '@elysiajs/html';
import { staticPlugin } from '@elysiajs/static'
import { indexPageView } from "./pages/index/view";

const app = new Elysia()
  .use(staticPlugin())
  .use(html())
  .get('/', () => indexPageView())
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
