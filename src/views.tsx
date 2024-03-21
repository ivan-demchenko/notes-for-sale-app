type WithChildren = {
  children: JSX.Element[] | JSX.Element | String
}


const GlobalHeader = () => (
  <header class="flex p-4 bg-gray-50">
    <section class="flex-none">
      <a class="font-bold text-blue">SellNotes</a>
    </section>
    <section class="flex-1 justify-end gap-2 flex">
      <a href="/">Login</a>
      <a href="/">Dashboard</a>
    </section>
  </header>
);

const GlobalFooter = () => (
  <footer class="px-4 py-5 my-5 bg-gray-50">
    All rights reserved
  </footer>
);

const Root = ({ children }: WithChildren) => {
  return (
    <html lang='en'>
      <head>
        <title>Hello World</title>
        <script src="https://unpkg.com/htmx.org@1.9.11"></script>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="/public/app.css" rel="stylesheet" />
      </head>
      <body>
        <GlobalHeader />
        <div class="px-5">
          {children}
        </div>
        <GlobalFooter />
      </body>
    </html>
  );
}

export const indexPage = () => {
  return (
    <Root>
      <h1>
        Hello world!
      </h1>
    </Root>
  );
}
