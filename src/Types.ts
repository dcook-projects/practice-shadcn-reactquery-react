export type NewUser = {
	email: string;
	username: string;
	password: string;
};

export type MyUser = {
	id: string;
	email: string;
	username: string;
	password: string;
};

export type NewPost = {
	userId: string;
	body: string;
	tags?: string;
};
