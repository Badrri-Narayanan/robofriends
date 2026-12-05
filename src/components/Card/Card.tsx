type CardProps = {
	username: string
	email: string
	id: number
}

export const Card = ({ username, email, id }: CardProps) => (
	<div className="robot-card">
		<img className="robot-avatar" alt={`${username}'s robot avatar`} src={`https://robohash.org/${id}?size=200x200`} />
		<h2>{username}</h2>
		<p>{email}</p>
	</div>
);