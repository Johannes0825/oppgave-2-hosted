import { useEffect, useState } from "react";
import { getFacts, getPic } from "../api/catApi";
import Image from "next/image";

export default function CatCard() {
    const [facts, setFacts] = useState<string[]>([]);
    const [pic, setPic] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isImageReady, setIsImageReady] = useState<boolean>(false);
    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setIsImageReady(false);
            setPic(null);

            try {
                const [fetchedFacts, fetchedPic] = await Promise.all([
                    getFacts(),
                    getPic(),
                ]);

                setTimeout(() => {
                    if (fetchedFacts)
                        setFacts(fetchedFacts.map((fact) => fact.fact));
                    if (fetchedPic) setPic(fetchedPic);
                }, 1000);
            } catch (err) {
                console.error(err);
                setIsLoading(false);
            }
        };

        fetchData();
    }, [count]);

    const handleImageLoad = () => {
        setIsImageReady(true);
        setIsLoading(false);
    };

    return (
        <>
            <div className="flex flex-col justify-center align-center m-auto gap-4 border-2 rounded-xl border-red-400 px-16 py-8">
                <button
                    className="bg-gray-950 border-2 border-gray-500 p-1 w-6/12 m-auto rounded-2xl active:bg-gray-900 active:scale-95 hover:bg-gray-800 hover:cursor-pointer"
                    onClick={() => {
                        setCount((prev) => prev + 1);
                    }}
                    disabled={isLoading}
                >
                    New cat
                </button>

                {(isLoading || !isImageReady) && (
                    <Image
                        className="rounded-2xl m-auto"
                        src="/loadingCat.jpeg"
                        alt="Loading cat"
                        width={350}
                        height={350}
                    />
                )}

                {pic && (
                    <Image
                        className={`rounded-2xl m-auto my-2  ${
                            isImageReady ? "opacity-100" : "opacity-0 absolute"
                        }`}
                        src={pic}
                        alt="picture of a cat"
                        width={350}
                        height={350}
                        onLoadingComplete={handleImageLoad}
                    />
                )}

                {!isLoading && isImageReady && facts && (
                    <>
                        <h3 className="text-center text-3xl">Fun facts</h3>
                        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:flex-col justify-center gap-4 mb-6">
                            {facts.map((fact, i) => (
                                <p
                                    key={i}
                                    className="text-center bg-gray-900 border-2 border-gray-700 text-white p-4 rounded-2xl w-full"
                                >
                                    {fact}
                                </p>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
