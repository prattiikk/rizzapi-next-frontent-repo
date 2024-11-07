import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";



export default function Component() {


  return (
    <div className={`min-h-[90vh] flex flex-col items-center justify-center p-4 md:p-6 max-w-4xl mx-auto relative bg-white dark:bg-black`}>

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
          {/* <Heart className="h-8 w-8 text-primary" /> */}
          <h1 className="text-2xl font-mono font-bold">rizzApi</h1>
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-gray-700 text-sm font-mono leading-relaxed text-justify max-w-[600px] mx-auto">
          Rizz API is a fun, totally free API that delivers the perfect pickup
          lines for any situation. Built by a smooth operator with a knack for
          clever one-liners, it&apos;s here to help you find that ideal line—whether
          you&apos;re breaking the ice, adding a playful touch to your app, or just
          looking for a laugh. From smooth and witty to flat-out funny, we&apos;ve
          got every kind of line ready for you. There&apos;s a small rate limit to
          keep things running smoothly, but otherwise, it&apos;s open for everyone to
          use and enjoy!
        </p>

        {/* Call to Action */}
        <div className="flex justify-center pt-4">
          <Link href="/docs">
            <Button size="lg" className="font-medium font-mono dark:bg-slate-500 dark:text-white">
              View Documentation
            </Button>
          </Link>
        </div>


      </div>
    </div>
  );
}