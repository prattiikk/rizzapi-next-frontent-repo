import Image from "next/image";


export default function Component() {
    return (
        <div className="min-h-[90vh] flex flex-col items-center justify-center p-4 md:p-6 max-w-4xl mx-auto bg-white dark:bg-black relative">

            <div className="absolute bottom-4 left-4  md:left-8">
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

                {/* Description */}
                <p className="text-muted-foreground text-gray-700 text-sm font-mono leading-relaxed text-justify max-w-[600px] mx-auto">
                    Totally Free!
                    Yes, you read that right! Rizz API is 100% free to use, with no hidden fees or surprises. I built this for the love of coding and a good laugh, and I want everyone to be able to use it without any cost.

                    If you find it helpful and would like to support in some way, just a friendly DM saying “hi” would mean the world to me! No payments needed—just enjoy and have fun with it!
                </p>

            </div>
        </div>
    );
}