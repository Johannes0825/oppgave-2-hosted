interface Users {
    username: string;
    email: string;
}

export default function UserCard({ username, email }: Users) {
    return (
        <div className="bg-gray-900 border border-gray-700 p-4 rounded-2xl">
            <p>{username}</p>
            <p>{email}</p>
        </div>
    );
}
