import Head from "next/head";
import Image from "next/image";

export default function Component() {
    return (
        <>
            <Head>
                <title>Pricing | Rizz API - Pickup Line API</title>
                <meta
                    name="description"
                    content="Discover the pricing for Rizz API, a free service offering a collection of witty and charming pickup lines for dating apps, bots, and more. Completely free with no hidden costs!"
                />
                <meta
                    name="keywords"
                    content="Rizz API pricing, pickup lines API, free pickup lines API, dating app API, humorous lines API, Rizz API cost"
                />
                <meta property="og:title" content="Pricing | Rizz API - Pickup Line API" />
                <meta
                    property="og:description"
                    content="Rizz API is 100% free to use, providing a collection of witty and charming pickup lines for dating apps, bots, and more."
                />
                <meta property="og:image" content="https://rizz-api.vercel.app/rizzApiCupid2.png" />
                <meta property="og:image:width" content="200" />
                <meta property="og:image:height" content="200" />
                <meta property="og:url" content="https://rizz-api.vercel.app/pricing" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Pricing | Rizz API - Pickup Line API" />
                <meta
                    name="twitter:description"
                    content="Rizz API is 100% free to use, providing a collection of witty and charming pickup lines for dating apps, bots, and more."
                />
                <meta name="twitter:image" content="https://rizz-api.vercel.app/rizzApiCupid2.png" />

                {/* Structured data - JSON-LD */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "WebPage",
                            "name": "Rizz API - Pickup Line API",
                            "url": "https://rizz-api.vercel.app/pricing",
                            "description": "Discover Rizz API's pricing - it's 100% free with no hidden fees. Use this API to add witty and charming pickup lines to your dating apps or projects.",
                        }),
                    }}
                />
                {/* Canonical URL */}
                <link rel="canonical" href="https://rizz-api.vercel.app/pricing" />
            </Head>

            <div className="min-h-[90vh] dark:text-gray-300 flex flex-col items-center justify-center p-4 md:p-6 max-w-4xl mx-auto bg-white dark:bg-black relative">

                {/* Cupid Logo Image 1 */}
                <div className="absolute bottom-4 left-4 md:left-8">
                    <Image
                        src="/rizzApiCupid2.png"
                        alt="Cupid Logo"
                        width={200}
                        height={200}
                        priority
                        className="bg-transparent -rotate-45 dark:filter dark:brightness-0 dark:contrast-50 dark:invert"
                    />
                </div>

                {/* Cupid Logo Image 2 */}
                <div className="absolute top-4 right-4 md:top-32 md:right-8">
                    <Image
                        src="/rizzApiCupid1.png"
                        alt="Cupid Logo"
                        width={200}
                        height={200}
                        priority
                        className="rotate-[30deg] bg-transparent dark:filter dark:brightness-0 dark:contrast-50 dark:invert"
                        style={{ backgroundImage: "none", background: "none" }}
                    />
                </div>

                <div className="space-y-8 w-full">
                    {/* Description */}
                    <p className="text-muted-foreground text-gray-700 text-sm font-mono leading-relaxed text-justify max-w-[600px] mx-auto">
                        Totally Free!
                        Yes, you read that right! Rizz API is 100% free to use, with no hidden fees or surprises. I built this for the love of coding and a good laugh, and I want everyone to be able to use it without any cost.

                        If you find it helpful and would like to support in some way, just a friendly DM saying “hi” would mean the world to me! No payments needed—just enjoy and have fun with it!
                    </p>

                </div>
            </div>
        </>
    );
}