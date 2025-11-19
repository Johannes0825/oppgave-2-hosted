"use client";

import CatCard from "../Components/CatCard";
import CookieCounter from "../Components/CookieButton";
import UserData from "../Components/UserData";

export default function Home() {
    return (
        <div className="flex m-10 h-screen items-start justify-center bg-zinc-50 font-sans dark:bg-gray-950">
            <main className="flex  w-full max-w-7xl flex-col items-start justify-center gap-8 bg-white dark:bg-gray-950 px-4 sm:px-16">
                <CookieCounter />
                <CatCard />
                <UserData />
            </main>
        </div>
    );
}
