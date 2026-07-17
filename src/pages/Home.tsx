import MyCard from "@/components/shared/MyCard";
import { useEffect, useState } from "react";
import { useUserContext } from "@/AuthContext";
import { getUserPosts, useDeletePost } from "@/firebase/api";
import type { NewPost } from "@/Types";
import { Button } from "@/components/ui/button";

function Home() {
	const { user } = useUserContext();
	const [posts, setPosts] = useState<NewPost[]>([]);

	useEffect(() => {
		async function fetchPosts() {
			const userPosts = await getUserPosts(user.id);
			setPosts(userPosts);
		}

		fetchPosts();
	}, [user.id]);

	async function handleDeletePost(body: string, userId: string) {
		await useDeletePost(body, userId);
		const userPosts = await getUserPosts(user.id);
		setPosts(userPosts);
	}

	return (
		<main className="flex min-h-svh flex-col items-center justify-center">
			{posts.map((post) => (
				<MyCard key={post.body}>
					<div>{post.body}</div>
					<div>{post.tags}</div>
					<Button
						className="mt-5 ml-auto mr-1.5 mb-1.5"
						onClick={() => handleDeletePost(post.body, post.userId)}
					>
						Delete
					</Button>
				</MyCard>
			))}
		</main>
	);
}

export default Home;
