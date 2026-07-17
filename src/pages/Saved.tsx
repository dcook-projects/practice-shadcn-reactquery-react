import MyCard from "@/components/shared/MyCard";

function Saved() {
	return (
		<main className="flex min-h-svh flex-col items-center justify-center">
			<MyCard>
				<div>Saved Posts</div>
			</MyCard>

			<MyCard>
				<h1 className="text-2xl font-bold mb-6">
					This is a title for the second post
				</h1>
				<p>
					This is definitely going to be the body paragraph for the second post.
					In no way is this small wall of text going to be a waste of time to
					read. This is most educational, as it provides a detailed look into
					the creative process involved with making a web site. It requires at
					true artistic mind to be able to create all the nuances involved with
					getting the design just right. As well as an expert finishing touch to
					give it that last little bit of beauty in order to wow the users of
					the web site.
				</p>
			</MyCard>
		</main>
	);
}

export default Saved;
