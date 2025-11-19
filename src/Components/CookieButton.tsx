import Image from "next/image";
import { useState } from "react";

export default function CookieCounter() {
    const [count, setCount] = useState(0);

    return (
        <div className="flex flex-col justify-center align-center m-auto gap-4 border-2 rounded-xl  border-red-400 px-24 py-4">
            <button
                className="flex flex-col gap-4 justify-center items-center h-full w-full cursor-pointer transition-all active:scale-110"
                onClick={() => {
                    setCount((prev) => prev + 1);
                }}
            >
                <Image
                    src="/cookie-1.png"
                    alt="Cookie"
                    width={200}
                    height={200}
                />
                <h2 className="text-2xl font-medium">Click Me!</h2>
            </button>
            <h1 className="text-center text-5xl font-bold">{count}</h1>
        </div>
    );
}
