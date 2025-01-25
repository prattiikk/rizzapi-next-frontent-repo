// "use client"
// import { useState } from "react";
// import { Menu, Bot, Dice1, RotateCcw, BookOpenText } from "lucide-react";

// const Chatbot = () => {
//     const [messages, setMessages] = useState([]);
//     const [input, setInput] = useState("");
//     const [feature, setFeature] = useState("ai-rizzler");
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//     const features = [
//         { id: "ai-rizzler", name: "AI Rizzler Guru" },
//         { id: "rizz-roulette", name: "Rizz Roulette" },
//         { id: "reverse-roulette", name: "Reverse Roulette" },
//         { id: "shakespeare-rizz", name: "Shakespeare Rizz" },
//     ];

//     const sendMessage = async () => {
//         if (!input) return;

//         const userMessage = { role: "user", content: input, feature };
//         setMessages([...messages, userMessage]);

//         try {
//             const res = await fetch("/api/chatbot", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ input, feature }),
//             });

//             const data = await res.json();
//             const botMessage = { role: "bot", content: data.response };
//             setMessages((prev) => [...prev, botMessage]);
//         } catch (error) {
//             console.error("Error fetching response:", error);
//             const botMessage = {
//                 role: "bot",
//                 content: "Oops! Something went wrong. Try again.",
//             };
//             setMessages((prev) => [...prev, botMessage]);
//         }

//         setInput("");
//     };

//     return (
//         <div className="w-screen h-screen flex items-center justify-center p-4 md:p-6">
//             <button 
//                 className="fixed top-4 left-4 md:hidden z-50 bg-white p-2 rounded-lg shadow-md"
//                 onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//             >
//                 <Menu size={24} />
//             </button>

//             <div className="w-full h-full max-w-7xl flex flex-col md:flex-row bg-white gap-4 md:gap-6 p-4 md:p-6">
//                 <div className={`${isMobileMenuOpen ? 'fixed inset-0 z-40 bg-white' : 'hidden'} md:relative md:block md:w-1/2`}>
//                     <div className="h-full flex flex-col">
//                         <div className="aspect-square w-full py-10">
//                             <div className="w-full h-full grid grid-cols-6 grid-rows-4 gap-6 text-gray-800">
//                                 <button 
//                                     onClick={() => {
//                                         setFeature("ai-rizzler");
//                                         setIsMobileMenuOpen(false);
//                                     }}
//                                     className={`col-span-2 row-span-4 rounded-[2.5rem] font-sans font-bold text-3xl text-wrap p-4 tracking-wide leading-normal transition-all duration-200 flex flex-col items-center justify-center gap-4
//                                         ${feature === "ai-rizzler" 
//                                             ? "bg-pink-400 shadow-2xl" 
//                                             : "bg-pink-200 hover:bg-pink-300 shadow-md hover:shadow-lg"
//                                         }`}
//                                 >
//                                     <Bot size={48} />
//                                     AI Rizzler Guru
//                                 </button>

//                                 <button 
//                                     onClick={() => {
//                                         setFeature("rizz-roulette");
//                                         setIsMobileMenuOpen(false);
//                                     }}
//                                     className={`col-span-2 row-span-2 rounded-[2.5rem] font-sans font-bold text-3xl text-wrap p-4 tracking-wide leading-normal transition-all duration-200 flex flex-col items-center justify-center gap-3
//                                         ${feature === "rizz-roulette" 
//                                             ? "bg-amber-400 shadow-2xl" 
//                                             : "bg-amber-200 hover:bg-amber-300 shadow-md hover:shadow-lg"
//                                         }`}
//                                 >
//                                     <Dice1 size={40} />
//                                     Rizz Roulette
//                                 </button>

//                                 <button 
//                                     onClick={() => {
//                                         setFeature("reverse-roulette");
//                                         setIsMobileMenuOpen(false);
//                                     }}
//                                     className={`col-span-2 row-span-2 rounded-[2.5rem] font-sans font-bold text-3xl text-wrap p-4 tracking-wide leading-normal transition-all duration-200 flex flex-col items-center justify-center gap-3
//                                         ${feature === "reverse-roulette" 
//                                             ? "bg-teal-400 shadow-2xl" 
//                                             : "bg-teal-200 hover:bg-teal-300 shadow-md hover:shadow-lg"
//                                         }`}
//                                 >
//                                     <RotateCcw size={36} />
//                                     Reverse Roulette
//                                 </button>

//                                 <button 
//                                     onClick={() => {
//                                         setFeature("shakespeare-rizz");
//                                         setIsMobileMenuOpen(false);
//                                     }}
//                                     className={`col-span-4 row-span-2 rounded-[2.5rem] font-sans font-bold text-3xl text-wrap p-4 tracking-wide leading-normal transition-all duration-200 flex flex-col items-center justify-center gap-3
//                                         ${feature === "shakespeare-rizz" 
//                                             ? "bg-violet-400 shadow-2xl" 
//                                             : "bg-violet-200 hover:bg-violet-300 shadow-md hover:shadow-lg"
//                                         }`}
//                                 >
//                                     <BookOpenText size={40} />
//                                     Shakespeare Rizz
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="flex-1 md:w-1/2 flex flex-col">
//                     <div className="flex-1 overflow-y-auto rounded-[2.5rem] min-h-[300px] md:min-h-0">
//                         {messages.map((msg, idx) => (
//                             <div
//                                 key={idx}
//                                 className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} mb-2`}
//                             >
//                                 <div
//                                     className={`p-4 rounded-[1.25rem] max-w-[80%] ${
//                                         msg.role === "user"
//                                             ? "bg-blue-500 text-white"
//                                             : "bg-gray-100 text-gray-800 shadow-sm"
//                                     }`}
//                                 >
//                                     {msg.content}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>

//                     <div className="flex gap-2">
//                         <input
//                             type="text"
//                             value={input}
//                             onChange={(e) => setInput(e.target.value)}
//                             onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
//                             placeholder="Type your message..."
//                             className="flex-1 p-3 border rounded-[1.25rem] focus:outline-none"
//                         />
//                         <button
//                             onClick={sendMessage}
//                             className="bg-black text-white px-6 py-3 rounded-[1.25rem] opacity-90 hover:opacity-100 transition duration-200"
//                         >
//                             Send
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

export default function error() {
    return (
        <div>
            <h1>404 - Page Not Found</h1>
        </div>
    );
}
// export default Chatbot;