import { Root } from "../../views";


export const indexPageView = () => {
  return (
    <Root>
      <section class="h-96 flex flex-col justify-center">
        <h1 class="font-bold text-5xl text-center">
          Your notes are priceless. Share them and earn.
        </h1>
      </section>
      <section class="py-6 px-2 italic text-center">
        <p>We process tons of information every day. Some of us take notes. Lots of those notes reflect unique experiences. This makes them priceless.</p>
        <p class="mt-4">Sign up and start making money for your work.</p>
      </section>
    </Root>
  );
}
