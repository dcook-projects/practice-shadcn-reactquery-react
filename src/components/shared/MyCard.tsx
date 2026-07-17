interface CardProps {
	children: React.ReactNode;
}

export default function MyCard({ children }: CardProps) {
	return <div className="card-primary">{children}</div>;
}
