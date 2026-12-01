//pages/index.js
import Head from "next/head";
import Image from "next/image";

import { Carousel } from "../components/Carousel";
import Heading from "@/components/Heading";
export default function Home() {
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
        <div className="m-3">
          <Carousel />
        </div>
        
        <div>
          <Image
            src={"/images/std.jpg"}
            alt="Call to Action"
            width={3000}
            height={200}
          />
        </div>
      </main>
    </div>
  );
}
