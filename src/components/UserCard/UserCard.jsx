import "./UserCard.css";

export const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <img src={user.image} alt="" className="user-card__img" />
      <div className="user-card__info">
        <h3>{user.firstName} {user.lastName}</h3>
        <p>Age: {user.age}</p>
        <p>Email: {user.email}</p>
      </div>
    </div>
  );
};