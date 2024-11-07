import Image from "next/image";


export default function Component() {
    return (
        <div className="min-h-[90vh] flex flex-col items-center justify-center p-4 md:p-6 max-w-4xl mx-auto bg-white dark:bg-black relative">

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

                {/* Description */}
                <p className="text-muted-foreground text-gray-700 text-sm font-mono leading-relaxed text-justify max-w-[600px] mx-auto">
                    Here, you’ll find a collection of pickup lines for every occasion, crafted to add a touch of fun to any project you’re working on. This API was built with a love for humor, charm, and clever one-liners—and it’s entirely free to use! Whether you’re making a dating app, a social bot, or just having fun with chat integrations, Rizz API is here to bring a little extra flair to your work.

                    Feel free to dive in, experiment, and use as much or as little as you like. This API is my small contribution to keep things lively on the internet. So, go ahead—try it out and enjoy!
                </p>

            </div>
        </div>
    );
}