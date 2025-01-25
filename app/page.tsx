import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head"; // Import Next.js Head component

export default function Component() {
  return (
    <>
      <Head>
        <title>Rizz API - Fetch Pickup Lines for Any Situation</title>
        <meta
          name="description"
          content="Rizz API provides a free service to fetch the perfect pickup lines for any situation. From funny to smooth, get the ideal line for your app or just for fun."
        />
        <meta
          name="keywords"
          content="pickup line API, funny pickup lines, smooth pickup lines, dating app, API for pickup lines"
        />
        <meta property="og:title" content="Rizz API - Fetch Pickup Lines for Any Situation" />
        <meta
          property="og:description"
          content="Rizz API provides a free service to fetch the perfect pickup lines for any situation. From funny to smooth, get the ideal line for your app or just for fun."
        />
        <meta property="og:image" content="https://rizz-api.vercel.app/rizzApiCupid1.png" />
        <meta property="og:image:alt" content="Rizz API Cupid Logo" />
        <meta property="og:image:width" content="200" />
        <meta property="og:image:height" content="200" />
        <meta property="og:url" content="https://rizz-api.vercel.app" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Rizz API - Fetch Pickup Lines for Any Situation" />
        <meta
          name="twitter:description"
          content="Rizz API provides a free service to fetch the perfect pickup lines for any situation. From funny to smooth, get the ideal line for your app or just for fun."
        />
        <meta name="twitter:image" content="https://rizz-api.vercel.app/rizzApiCupid1.png" />
        <link rel="canonical" href="https://rizz-api.vercel.app" />
        {/* Structured data - JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebAPI",
              "name": "Rizz API",
              "url": "https://rizz-api.vercel.app",
              "description": "Rizz API offers a free service to fetch pickup lines.",
              "endpointDescription": "Fetch pickup lines API endpoint for your app.",
              "operation": {
                "@type": "Operation",
                "name": "Fetch Pickup Lines",
                "url": "https://rizz-api.vercel.app/endpoint",
                "method": "GET",
                "responseFormat": "JSON",
              },
            }),
          }}
        />
      </Head>

      <div className="min-h-[90vh] dark:text-gray-300 flex flex-col items-center justify-center p-4 md:p-6 max-w-4xl mx-auto relative bg-white dark:bg-black">
        <div className="absolute bottom-4 left-4 md:left-8">
          <Image
            src="/rizzApiCupid2.png"
            alt="Cupid Logo"
            width={200}
            height={200}
            className="bg-transparent -rotate-45 dark:filter dark:brightness-0 dark:contrast-50 dark:invert"
          />
        </div>
        <div className="absolute top-4 right-4 md:top-32 md:right-8">
          <Image
            src="/rizzApiCupid1.png"
            alt="Cupid Logo"
            width={200}
            height={200}
            className="rotate-[30deg] bg-transparent dark:filter dark:brightness-0 dark:contrast-50 dark:invert"
            style={{ backgroundImage: "none", background: "none" }}
          />
        </div>
        <div className="space-y-8 w-full">
          {/* Logo and Title */}
          <div className="flex items-center gap-2 justify-center">
            <h1 className="text-2xl font-mono font-bold">rizzApi</h1>
          </div>
          {/* Description */}
          <p className="text-muted-foreground text-gray-700 dark:text-gray-300 text-sm font-mono leading-relaxed text-justify max-w-[600px] mx-auto">
            Rizz API is a free and fun API service that offers both standard and serverless versions, delivering the perfect pickup lines for any occasion. Whether you’re building a chatbot, adding humor to your app, creating a social media bot, or simply looking for a laugh, the API has you covered. From smooth and witty to downright hilarious, there’s a line for every vibe. With endpoints for fetching random lines, filtering by categories, or searching specific terms, it’s versatile and easy to integrate into any project. While there’s a small rate limit to keep things running smoothly, the API is open for everyone to use and enjoy!
          </p>

          {/* Call to Action */}
          <div className="flex justify-center pt-4">
            <Link href="/docs">
              <Button size="lg" className="font-medium font-mono dark:bg-white dark:text-black dark:opacity-70">
                Docs
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}