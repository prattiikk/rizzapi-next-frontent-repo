"use client"
import React from 'react';
import { Moon, Sun, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from '@/components/ui/sheet';
// import Link from 'next/link';

interface Section {
    title: string;
    content: string;
}

interface CodeBlockProps {
    children: React.ReactNode;
    language?: string;
}

interface ThemeProviderProps {
    children: React.ReactElement;
}

interface DocumentationProps {
    theme?: string;
    setTheme?: (theme: string) => void;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ children, language = 'plaintext' }) => (
    <pre className="p-4 sm:p-6 md:p-8 bg-gray-100 dark:bg-gray-800 font-medium rounded-lg sm:rounded-xl md:rounded-[2.5rem] overflow-x-auto text-xs sm:text-sm md:text-base">
        <code className={`language-${language}`}>{children}</code>
    </pre>
);

const sections: Section[] = [
    {
        title: 'Introduction',
        content: `Welcome to the Rizz API, your ultimate destination for a delightful collection of pickup lines! Whether you're building a fun app or looking to enhance conversations, our API offers a variety of categorized pickup lines that can bring charm and humor to any interaction.

To get started, simply follow these steps:
1. Use the base URL: https://rizzapi.vercel.app/
2. Explore our different endpoints designed for various pickup line functionalities.
3. Make your first request and see the magic unfold!

Example of a simple request to fetch a random pickup line:
\`\`\`
curl https://rizzapi.vercel.app/random
\`\`\``
    },
    {
        title: 'Endpoints',
        content: `The Rizz API provides several endpoints to help you access pickup lines easily:

1. GET /random: \n\n\tFetch a random pickup line from our extensive database. Perfect for adding spontaneity to your application.
   \n - Example usage:
   \`\`\`
   GET\t https://rizzapi.vercel.app/random
   \`\`\`


2. GET /list: \n\n\tRetrieve a paginated list of pickup lines. You can specify the page number and the number of lines per page for customized results. This is ideal for displaying multiple options at once.
   \n- Query Parameters:
     \t- page (optional): The page number to retrieve. Defaults to 1.
     \t- perPage (optional): The number of pickup lines per page. Defaults to 20.
   \n - Example usage:
  \`\`\`
   GET\t https://rizzapi.vercel.app/list?page=2&perPage=15
   \`\`\`


3. GET /category/:category: \n\n\tFilter pickup lines based on specific categories such as 'Cheesy', 'Clever', 'Complimentary', 'Flirty', 'Funny', and 'Romantic'. This allows you to tailor the lines to fit the context of your app or conversation. Additionally, this endpoint supports pagination, allowing you to specify the number of lines returned and the page number, similar to the list endpoint.
  \n- Example usage:
   \`\`\`
   GET\t https://rizzapi.vercel.app/category/funny?page=1&perPage=20
   \`\`\`


4. GET /random/text: \n\n\tFetch a random pickup line in textual format.
   \n - Example usage:
   \`\`\`
   GET\t https://rizzapi.vercel.app/random/text
   \`\`\``

    },
    {
        title: 'Response Format',
        content: `All responses from the Rizz API are delivered in a JSON format except (/random/text) endpoint, ensuring easy integration and parsing within your applications. Each response contains useful information, including the pickup line, its category, language, and more.

For instance, a typical response from the /random endpoint would look like this:
\`\`\`
  {
    "_id": "65147a8b63ef48d364f9fc2a",
    "text": "I need you the way a drowning man needs air.",
    "category": "Complimentary",
    "language": "English",
    "tags": [],
    "ratings": {
    "average": 0,
    "count": 0
    },
    "usageExamples": [],
    "dateCreated": "2023-09-27T18:55:07.151Z",
    "comments": [],
    "__v": 0
  }
\`\`\``
    },
    {
        title: 'Errors',
        content: `While using the Rizz API, you may encounter some common errors. Understanding these will help you troubleshoot effectively:

- 404 Not Found: This indicates that the requested endpoint does not exist or no pickup line matches the specified criteria. Ensure that your URL is correct.
- 429 Too Many Requests: This means you've exceeded the rate limit for the API. It's advisable to implement retry logic after waiting for some time.

Here is an example of what an error response may look like:
\`\`\`
{
  "error": {
    "code": 404,
    "message": "Not Found"
  }
}
\`\`\``
    },
    {
        title: 'Rate Limits',
        content: `To ensure a smooth experience for all users, the Rizz API enforces rate limits. These limits prevent abuse and ensure fair usage across the platform. The current rate limits are as follows:

- 100 requests per minute
- 1,000 requests per hour
- 10,000 requests per day

If you reach these limits, please pause your requests for a short period before trying again. This helps maintain the performance of the API for everyone.`
    },
    {
        title: 'Support',
        content: `We are here to help you! If you have any questions or encounter issues while using the Rizz API, don’t hesitate to reach out. Here are a couple of ways to get support:

- Email: pvks5423@gmail.com
- or drop me a message on https://x.com/_prattiikk

i'll be excited to see how you use the Rizz API to add fun and flair to your applications!`
    },
];



const renderContent = (content: string): React.ReactNode[] => {
    const parts = content.split(/(\`\`\`[\s\S]*?\`\`\`)/g);
    return parts.map((part, index) => {
        if (part.startsWith('```') && part.endsWith('```')) {
            const match = part.match(/```(\w+)?\n([\s\S]+)```/);
            const [, , code] = match || [null, null, part.replace(/```/g, '')];
            return <CodeBlock key={index} >{code.trim()}</CodeBlock>;
        }
        return (
            <p key={index} className="mb-4 font-mono leading-loose sm:leading-loose md:leading-loose text-xs sm:text-sm md:text-base whitespace-pre-wrap">
                {part}
            </p>
        );
    });
};

const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
    const [theme, setTheme] = React.useState<'light' | 'dark'>('light');

    React.useEffect(() => {
        // Check for system preference
        if (typeof window !== 'undefined') {
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                setTheme('dark');
            }

            // Check for stored preference
            const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
            if (stored) {
                setTheme(stored);
            }
        }
    }, []);

    React.useEffect(() => {
        if (typeof document !== 'undefined') {
            if (theme === 'dark') {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
            localStorage.setItem('theme', theme);
        }
    }, [theme]);

    return React.cloneElement(children, { theme, setTheme });
};

const Documentation: React.FC<DocumentationProps> = ({ theme = 'light', setTheme = () => { } }) => {
    const [activeSection, setActiveSection] = React.useState<string>(sections[0].title);
    const [isSheetOpen, setIsSheetOpen] = React.useState<boolean>(false);

    const handleSectionChange = (title: string): void => {
        setActiveSection(title);
        setIsSheetOpen(false);
    };

    return (
        <div className="flex min-h-screen bg-white dark:bg-black transition-colors duration-200">
            {/* Sidebar for desktop */}
            <nav className="hidden w-64 border-r border-gray-200 dark:border-gray-800 lg:block">
                {/* <div className="flex h-16 items-center border-b border-gray-200 dark:border-gray-800 px-6">
                    <Link href={"/"}><span className="text-lg font-bold font-mono">RizzAPI</span></Link>
                </div> */}
                <div className="sticky top-0 px-4 py-6">
                    {sections.map((section) => (
                        <button
                            key={section.title}
                            onClick={() => handleSectionChange(section.title)}
                            className={`mb-2 w-full rounded-lg px-4 py-2 text-left text-sm font-mono transition-colors duration-200 leading-relaxed
                                ${activeSection === section.title
                                    ? 'bg-gray-100 dark:bg-gray-800'
                                    : 'hover:bg-gray-50 dark:hover:bg-gray-900'
                                }`}
                        >
                            {section.title}
                        </button>
                    ))}
                </div>
            </nav>

            {/* Mobile menu */}
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="lg:hidden fixed left-4 top-4 z-20">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Toggle Menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64 pt-16">
                    <nav className="flex flex-col gap-4">
                        {sections.map((section) => (
                            <button
                                key={section.title}
                                onClick={() => handleSectionChange(section.title)}
                                className={`text-sm text-left py-2 px-4 font-mono rounded-lg transition-colors duration-200 leading-relaxed
                                    ${activeSection === section.title
                                        ? 'bg-gray-100 dark:bg-gray-800'
                                        : 'hover:bg-gray-50 dark:hover:bg-gray-900'
                                    }`}
                            >
                                {section.title}
                            </button>
                        ))}
                    </nav>
                </SheetContent>
            </Sheet>

            {/* Main content */}
            <main className="flex-1 p-4 sm:p-6 md:p-8">
                <div className="mb-8 flex justify-end">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                        className="fixed right-4 top-4 z-20 lg:static"
                    >
                        <Sun className="h-6 w-6 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-6 w-6 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                        <span className="sr-only">Toggle theme</span>
                    </Button>
                </div>
                <div className="max-w-3xl mx-auto mt-16 lg:mt-0">
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 font-mono leading-relaxed">
                        {activeSection}
                    </h1>
                    <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none leading-loose">
                        {renderContent(sections.find(section => section.title === activeSection)?.content || '')}
                    </div>
                </div>
            </main>
        </div>
    );
};

const App = () => (
    <ThemeProvider>
        <Documentation />
    </ThemeProvider>
);

export default App;