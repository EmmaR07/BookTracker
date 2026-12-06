from datetime import datetime, timezone
from werkzeug.security import generate_password_hash, check_password_hash
from .extensions import db


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    books = db.relationship("UserBook", back_populates="user", cascade="all, delete-orphan")

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)


class Book(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    google_volume_id = db.Column(db.String(100), unique=True, nullable=False, index=True)
    title = db.Column(db.String(500), nullable=False)
    authors = db.Column(db.String(1000), default="")
    description = db.Column(db.Text, default="")
    thumbnail = db.Column(db.String(1000), default="")
    page_count = db.Column(db.Integer, nullable=True)

    user_books = db.relationship("UserBook", back_populates="book", cascade="all, delete-orphan")


class UserBook(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False, index=True)
    book_id = db.Column(db.Integer, db.ForeignKey("book.id"), nullable=False, index=True)
    status = db.Column(db.String(30), nullable=False, default="Want to Read")
    current_page = db.Column(db.Integer, nullable=False, default=0)
    added_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    user = db.relationship("User", back_populates="books")
    book = db.relationship("Book", back_populates="user_books")

    __table_args__ = (
        db.UniqueConstraint("user_id", "book_id", name="unique_user_book"),
    )

    def to_dict(self):
        total = self.book.page_count or 0
        progress = round((self.current_page / total) * 100) if total > 0 else 0
        return {
            "id": self.id,
            "status": self.status,
            "current_page": self.current_page,
            "page_count": total or None,
            "progress": min(progress, 100),
            "book": {
                "id": self.book.id,
                "google_volume_id": self.book.google_volume_id,
                "title": self.book.title,
                "authors": self.book.authors,
                "description": self.book.description,
                "thumbnail": self.book.thumbnail,
                "page_count": self.book.page_count,
            },
        }
