import Head from "next/head";
import Image from "next/image";

export default function Component() {
    return (
        <>
            <Head>
                <title>About | Rizz API - Pickup Line API</title>
                <meta
                    name="description"
                    content="Learn more about Rizz API, a collection of witty and charming pickup lines for any occasion, ideal for dating apps, bots, and more."
                />
                <meta
                    name="keywords"
                    content="pickup lines API, Rizz API, about Rizz API, dating app API, humorous lines API"
                />
                <meta property="og:title" content="About | Rizz API - Pickup Line API" />
                <meta
                    property="og:description"
                    content="Learn more about Rizz API, a collection of witty and charming pickup lines for any occasion."
                />
                <meta property="og:image" content="https://rizz-api.vercel.app/rizzApiCupid2.png" />
                <meta property="og:image:width" content="200" />
                <meta property="og:image:height" content="200" />
                <meta property="og:url" content="https://rizz-api.vercel.app/about" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="About | Rizz API - Pickup Line API" />
                <meta
                    name="twitter:description"
                    content="Learn more about Rizz API, a collection of witty and charming pickup lines for any occasion."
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
                            "url": "https://rizz-api.vercel.app/about",
                            "description": "Explore Rizz API, a service offering a collection of witty and charming pickup lines for any occasion.",
                        }),
                    }}
                />
                
                {/* Canonical URL */}
                <link rel="canonical" href="https://rizz-api.vercel.app/about" />
                
                {/* Robots meta tag */}
                <meta name="robots" content="index, follow" />
            </Head>

            <div className="min-h-[90vh] flex flex-col items-center justify-center p-4 md:p-6 max-w-4xl mx-auto dark:text-gray-300 bg-white dark:bg-black relative">
                {/* Cupid Logo Image 1 */}
                <div className="absolute bottom-4 left-4 md:left-8">
                    <Image
                        src="/rizzApiCupid2.png"
                        alt="Cupid Logo"
                        width={200}
                        height={200}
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
                        className="rotate-[30deg] bg-transparent dark:filter dark:brightness-0 dark:contrast-50 dark:invert"
                        style={{ backgroundImage: "none", background: "none" }}
                    />
                </div>

                <div className="space-y-8 w-full">
                    {/* Page Description */}
                    <p className="text-muted-foreground text-gray-700 text-sm font-mono leading-relaxed text-justify max-w-[600px] mx-auto">
                        Here, you&rsquo;ll find a collection of pickup lines for every occasion, crafted to add a touch of fun to any project you&rsquo;re working on. This API was built with a love for humor, charm, and clever one-liners&mdash;and it&rsquo;s entirely free to use! Whether you&rsquo;re making a dating app, a social bot, or just having fun with chat integrations, Rizz API is here to bring a little extra flair to your work.
                        <br />
                        <br />
                        Feel free to dive in, experiment, and use as much or as little as you like. This API is my small contribution to keep things lively on the internet. So, go ahead&mdash;try it out and enjoy!
                    </p>
                </div>
            </div>
        </>
    );
}