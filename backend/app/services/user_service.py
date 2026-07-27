from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserCreate
from app.auth.hashing import hash_password, verify_password


def get_user_by_email(db: Session, email: str):
    """
    Fetch a user by email.
    """
    return db.query(User).filter(User.email == email).first()


def create_user(db: Session, user: UserCreate):
    """
    Create a new user with a hashed password.
    """
    hashed_password = hash_password(user.password)

    new_user = User(
        full_name=user.full_name,
        email=user.email,
        password=hashed_password,
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


def authenticate_user(db: Session, email: str, password: str):
    """
    Authenticate a user by email and password.
    Returns the user if credentials are valid, otherwise None.
    """
    user = get_user_by_email(db, email)

    if user is None:
        return None

    if not verify_password(password, user.password):
        return None

    return user


def get_user_by_id(db: Session, user_id: int):
    """
    Fetch a user by ID.
    """
    return db.query(User).filter(User.id == user_id).first()


def get_all_users(db: Session):
    """
    Fetch all users.
    """
    return db.query(User).all()