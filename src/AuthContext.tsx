//import { auth } from "./firebase/config";
import { createContext, useEffect, useState, useContext } from "react";
import type { MyUser, NewUser } from "./Types";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, getAuth } from "firebase/auth";
import { getUserById } from "./firebase/api";

const INITIAL_USER = {
	id: "",
	username: "",
	email: "",
	password: "",
};

type ContextType = {
	user: MyUser;
	isLoading: boolean;
};

const INITIAL_STATE = {
	user: INITIAL_USER,
	isLoading: false,
};

const AuthContext = createContext<ContextType>(INITIAL_STATE);

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const navigate = useNavigate();
	const [user, setUser] = useState<MyUser>(INITIAL_USER);
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		setIsLoading(true);
		const auth = getAuth();
		const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
			if (firebaseUser) {
				const data = await getUserById(firebaseUser.uid);

				if (data) {
					const fields = data.data();
					setUser({
						id: fields.id,
						email: fields.email,
						username: fields.username,
						password: fields.password,
					});
				}

				setIsLoading(false);
			} else {
				setUser(INITIAL_USER);
				setIsLoading(false);
				navigate("/signin");
			}
		});

		return () => unsubscribe();
	}, [navigate]);

	const value = {
		user: user,
		isLoading: isLoading,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useUserContext() {
	return useContext(AuthContext);
}
