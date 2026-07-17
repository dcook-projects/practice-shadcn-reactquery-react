import {
	signInWithEmailAndPassword,
	signOut,
	createUserWithEmailAndPassword,
	getAuth,
} from "firebase/auth";
import type { NewPost, NewUser } from "@/Types";
import {
	addDoc,
	collection,
	query,
	where,
	getDocs,
	doc,
	deleteDoc,
} from "firebase/firestore";
import { db } from "@/firebase/config";

export async function useSignInWithEmailAndPassword(
	email: string,
	password: string,
) {
	const auth = getAuth();

	try {
		const userCredential = await signInWithEmailAndPassword(
			auth,
			email,
			password,
		);

		return userCredential;
	} catch (error) {
		alert(error);
	}
}

export async function useSignOut() {
	const auth = getAuth();
	await signOut(auth);
	// try {
	//   await signOut(auth);
	// } catch(error) {
	//   throw error;
	// }
}

//this should return a MyUser object
export async function useSignup(user: NewUser) {
	const auth = getAuth();

	try {
		const userCredential = await createUserWithEmailAndPassword(
			auth,
			user.email,
			user.password,
		);

		await addDoc(collection(db, "users"), {
			id: userCredential.user.uid,
			username: user.username,
			email: user.email,
			password: user.password,
		});

		return userCredential;
	} catch (error) {
		console.error("There was an error creating a user");
		return error;
	}
}

export async function useCreatePost(post: NewPost) {
	try {
		await addDoc(collection(db, "posts"), {
			userId: post.userId,
			body: post.body,
			tags: post.tags,
		});
	} catch (error) {
		console.error("There was an error creating a post");
		throw error;
	}
}

export async function getUserById(userId: string) {
	const usersRef = collection(db, "users");
	const q = query(usersRef, where("id", "==", userId));
	const querySnapshot = await getDocs(q);

	if (querySnapshot.empty) {
		console.log("USER NOT FOUND IN SEARCH");
		return null;
	}

	// There should only be one document in the snapshot, since user IDs are unique
	return querySnapshot.docs[0];
}

export async function getUserPosts(userId: string) {
	const postsRef = collection(db, "posts");
	const q = query(postsRef, where("userId", "==", userId));
	const querySnapshot = await getDocs(q);

	const posts = querySnapshot.docs.map((doc) => ({
		...(doc.data() as NewPost),
	}));

	return posts;
}

export async function useDeletePost(body: string, userId: string) {
	const postsRef = collection(db, "posts");
	const q = query(
		postsRef,
		where("userId", "==", userId),
		where("body", "==", body),
	);
	const querySnapshot = await getDocs(q);
	const postId = querySnapshot.docs[0].id;

	await deleteDoc(doc(db, "posts", postId));
}
