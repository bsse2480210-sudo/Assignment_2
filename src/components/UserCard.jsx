import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
// import "./UserCard.css";

function UserCard({ user }) {
  return (
    <Card className="user-card h-100 text-center border-0">
      <div className="user-card-banner" />

      <Card.Body className="pt-0">
        <Card.Img
          src={user.image}
          alt={user.firstName}
          className="user-avatar"
        />

        <Card.Title as="h5" className="user-name">
          {user.firstName} {user.lastName}
        </Card.Title>

        {user.company?.title && (
          <Badge pill className="user-role mb-3">
            {user.company.title}
          </Badge>
        )}

        <div className="user-info">
          <div className="user-info-row">
            <span className="user-info-icon"></span>
            <span className="text-truncate">{user.email}</span>
          </div>
          <div className="user-info-row">
            <span className="user-info-icon"></span>
            <span>{user.phone}</span>
          </div>
        </div>
      </Card.Body>

      <Card.Footer className="user-card-footer">
         {user.address?.city}, {user.address?.country}
      </Card.Footer>
    </Card>
  );
}

export default UserCard;