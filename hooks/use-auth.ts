import { useState } from 'react';

interface User {
    username: string;
}

export function useAuth() {
    const [isSignedIn, setIsSignedIn] = useState(false);
    const [user, setUser] = useState<User | null>(null);

    const signIn = (username: string) => {
        setUser({ username });
        setIsSignedIn(true);
    };

    const signOut = () => {
        setUser(null);
        setIsSignedIn(false);
    };

    return {
        isSignedIn,
        user,
        username: user?.username,
        signIn,
        signOut,
    };
}
