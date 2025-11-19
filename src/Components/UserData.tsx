import { useState, FormEvent } from "react";
import { mockData } from "../data/data";
import UserCard from "./UserCard";

interface Users {
    username: string;
    email: string;
}

export default function UserData() {
    const [data, setData] = useState<Users[]>(mockData);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const formValues: Users = {
            username: formData.get("username") as string,
            email: formData.get("email") as string,
        };
        if (formValues.username.trim() && formValues.email.trim()) {
            setData((prev) => [...prev, formValues]);
            e.currentTarget.reset();
        } else {
            alert("Fyll ut begge felt");
        }
    };

    return (
        <div className="flex flex-col m-auto border-2  border-red-400 px-16 py-6 rounded-2xl">
            <form
                className="grid grid-cols-4 gap-3 my-4"
                onSubmit={handleSubmit}
            >
                <label htmlFor="username">Username: </label>
                <input
                    className="border px-2 border-gray-700 rounded-2xl col-span-3"
                    required
                    type="text"
                    id="username"
                    name="username"
                />
                <label htmlFor="email">E-mail:</label>
                <input
                    className="border px-2 border-gray-700 rounded-2xl col-span-3"
                    required
                    type="text"
                    id="email"
                    name="email"
                />
                <button
                    className="border hover:cursor-pointer border-gray-700 rounded-2xl col-span-4 justify-start bg-gray-950 hover:bg-gray-800 active:bg-gray-900"
                    type="submit"
                >
                    Submit
                </button>
            </form>
            <div className="grid  py-4 gap-4 md:grid-cols-2 sm:flex-col">
                {data.map((user, i) => (
                    <UserCard key={i} {...user} />
                ))}
            </div>
        </div>
    );
}
