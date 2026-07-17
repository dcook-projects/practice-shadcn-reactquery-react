import { PostValidation } from "@/Validation";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { useCreatePost } from "@/firebase/api";
import type { NewPost } from "@/Types";
import { useUserContext } from "@/AuthContext";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

type PostFormData = z.infer<typeof PostValidation>;

function CreatePost() {
	const navigate = useNavigate();
	const { user } = useUserContext();
	const form = useForm<PostFormData>({
		resolver: zodResolver(PostValidation),
		defaultValues: {
			body: "",
			tags: "",
		},
	});

	async function handlePost(post: PostFormData) {
		const postToAdd: NewPost = {
			userId: user.id,
			body: post.body,
			tags: post.tags,
		};

		try {
			await useCreatePost(postToAdd);
			toast.success("Post has been created");
			navigate("/");
		} catch (error) {
			console.error(error);
			toast.error("There was an error creating the post");
		}
	}

	return (
		<main className="flex min-h-svh flex-col items-center justify-center">
			<form className="min-w-sm" onSubmit={form.handleSubmit(handlePost)}>
				<FieldGroup>
					<FieldSet>
						<FieldLegend>Create a new Post</FieldLegend>
						<FieldDescription>
							Posts must contain at least one character
						</FieldDescription>

						<Controller
							name="body"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field>
									<FieldLabel htmlFor="body">Post</FieldLabel>
									<Textarea
										{...field}
										id="body"
										placeholder="Enter your thoughts..."
										required
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>

						<Controller
							name="tags"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field>
									<FieldLabel htmlFor="tags">Tags</FieldLabel>
									<Input
										{...field}
										id="tags"
										placeholder="Enter tags, separated by a comma"
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
					</FieldSet>

					<Field>
						<Button type="submit">Submit</Button>
					</Field>
				</FieldGroup>
			</form>
		</main>
	);
}

export default CreatePost;
