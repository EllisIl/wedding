//pages/index.js
import Head from "next/head";
import Image from "next/image";

import { Carousel } from "../components/Carousel";
import Heading from "@/components/Heading";
export default function Home() {
  const basePath = process.env.NODE_ENV === 'production'
  ? '/wedding'
  : ''

  return (
    <div>
      <Head>
        <title>James and Amy Wedding</title>
        <meta
          name="description"
          content="Information regarding the marriage of James and Amy"
        />
        <link rel="icon" href="/flowers.ico" />
      </Head>
      <header>
        <Heading />
      </header>
      <main>
        <div className="">
          <Carousel />
        </div>

        <div>
          <Image
            src={`${basePath}/images/std.jpg`}
            alt="Call to Action"
            width={1000}
            height={200}
            className="w-full max-w-[1000px] h-auto p-4 m-auto"
          />
        </div>
      </main>
    </div>
  );
}
