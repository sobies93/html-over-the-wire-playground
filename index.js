import Koa from "koa";
import Router from "@koa/router";

const app = new Koa();
const router = new Router();

router.get('/', async (ctx) => {
  ctx.body = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>HTML Over The Wire Playground</title>
      <script src="https://unpkg.com/htmx.org@1.9.10"></script>
    </head>
    <body>
      <h1>Hello from Koa + htmx!</h1>
      <button hx-get="/time" hx-target="#result" hx-swap="outerHTML">Get Server Time</button>
      <div id="result"></div>
    </body>
    </html>
  `;
});

router.get('/time', async (ctx) => {
  ctx.body = `<div id=\"result\">Server time: ${new Date().toLocaleTimeString()}</div>`;
});

app.use(router.routes()).use(router.allowedMethods());

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
