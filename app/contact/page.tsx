import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

// SEO Metadata for the Contact Page
export const metadata: Metadata = {
    title: "Contact Us | RizzApi",
    description: "Have questions or suggestions? Reach out to us and say 'hi'! We’re always happy to hear from you at RizzApi.",
    keywords: "contact us, feedback, Rizz API, pickup lines, suggestions, contact Rizz API, RizzApi support, reach out, RizzApi contact",
    openGraph: {
        title: "Contact Us | RizzApi",
        description: "Have questions or suggestions? Reach out to us and say 'hi'! We’re always happy to hear from you at RizzApi.",
        url: "https://your-site-url/contact",
        siteName: "RizzApi",
        images: [
            {
                url: "/rizzApiCupid1.png", // Use the Cupid image for the OG image
                width: 1200,
                height: 630,
                alt: "Cupid Logo - RizzApi",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Contact Us | RizzApi",
        description: "Have questions or suggestions? Reach out to us and say 'hi'! We’re always happy to hear from you at RizzApi.",
        images: "/rizzApiCupid1.png", // Twitter image
    },
};

export default function Component() {
    return (
        <div className="min-h-[90vh] dark:text-gray-300 flex flex-col items-center justify-center p-4 md:p-6 max-w-4xl mx-auto bg-white dark:bg-black relative">
            {/* Cupid Logo 1 */}
            <div className="absolute bottom-4 left-4 md:left-8">
                <Image
                    src="/rizzApiCupid2.png"
                    alt="Cupid Logo"
                    width={200}
                    height={200}
                    className="bg-transparent -rotate-45 dark:filter dark:brightness-0 dark:contrast-50 dark:invert"
                />
            </div>

            {/* Cupid Logo 2 */}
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
                {/* Contact Description */}
                <p className="text-muted-foreground text-gray-700 text-sm font-mono leading-relaxed text-justify max-w-[600px] mx-auto">
                    Have questions, suggestions, or just want to say “hi”? I’d love to hear from you! I’m always open to feedback, new ideas, or even just a friendly chat about anything related to Rizz API (or pickup lines in general!).
                    <br />
                    <br />
                    You can reach out on any of my contacts here, and if you really want to show support, simply drop me a DM saying “hi”—that would be more than enough and would totally make my day. Looking forward to hearing from you!
                </p>
            </div>

            {/* Contact Links */}
            <div className="font-mono tracking-tighter flex flex-col mt-12">
                <Link
                    href="mailto:pvks5423@gmail.com"
                    className="underline text-black font-medium"
                >
                    mail : pvks5423@gmail.com
                </Link>
                <Link
                    href="https://x.com/_prattiikk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-black font-medium"
                >
                    twitter
                </Link>
            </div>
        </div>
    );
}