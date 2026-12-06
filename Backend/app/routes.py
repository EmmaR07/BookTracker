import os
import requests
from flask import Blueprint, jsonify, request
from flask_jwt_extended import (
    create_access_token, get_jwt_identity, jwt_required
)
from sqlalchemy.exc import IntegrityError
from .extensions import db
from .models import User, Book, UserBook

api = Blueprint("api", __name__)
VALID_STATUSES = {"Want to Read", "Currently Reading", "Finished"}


def error(message, status=400):
    return jsonify({"error": message}), status


def current_user_id():
    return int(get_jwt_identity())


@api.get("/health")
def health():
    return jsonify({"status": "ok", "message": "BookTracker API is running"})


@api.post("/auth/register")
def register():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not email or "@" not in email:
        return error("Enter a valid email address.")
    if len(password) < 8:
        return error("Password must be at least 8 characters.")
    if User.query.filter_by(email=email).first():
        return error("An account with that email already exists.", 409)

    user = User(email=email)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": {"id": user.id, "email": user.email}}), 201


@api.post("/auth/login")
def login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    user = User.query.filter_by(email=email).first()

    if not user or not user.check_password(password):
        return error("Email or password is incorrect.", 401)

    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": {"id": user.id, "email": user.email}})


@api.get("/auth/me")
@jwt_required()
def me():
    user = db.session.get(User, current_user_id())
    if not user:
        return error("Account not found.", 404)
    return jsonify({"id": user.id, "email": user.email})


@api.get("/books/search")
@jwt_required()
def search_books():
    query = (request.args.get("q") or "").strip()
    if len(query) < 2:
        return error("Enter at least two characters to search.")

    params = {"q": query, "maxResults": 12}
    api_key = os.getenv("GOOGLE_BOOKS_API_KEY")
    if api_key:
        params["key"] = api_key

    try:
        response = requests.get(
            "https://www.googleapis.com/books/v1/volumes",
            params=params,
            timeout=10,
        )
        response.raise_for_status()
        payload = response.json()
    except requests.RequestException:
        return error("Book search is temporarily unavailable. Please try again.", 502)

    results = []
    for item in payload.get("items", []):
        info = item.get("volumeInfo", {})
        results.append({
            "google_volume_id": item.get("id"),
            "title": info.get("title", "Untitled"),
            "authors": ", ".join(info.get("authors", [])),
            "description": info.get("description", ""),
            "thumbnail": info.get("imageLinks", {}).get("thumbnail", ""),
            "page_count": info.get("pageCount"),
        })
    return jsonify(results)


@api.get("/books")
@jwt_required()
def get_books():
    entries = (
        UserBook.query.filter_by(user_id=current_user_id())
        .join(Book).order_by(UserBook.added_at.desc()).all()
    )
    return jsonify([entry.to_dict() for entry in entries])


@api.post("/books")
@jwt_required()
def add_book():
    data = request.get_json(silent=True) or {}
    google_id = (data.get("google_volume_id") or "").strip()
    if not google_id:
        return error("A Google Books volume ID is required.")

    status = data.get("status", "Want to Read")
    if status not in VALID_STATUSES:
        return error("Choose a valid reading status.")

    book = Book.query.filter_by(google_volume_id=google_id).first()
    if not book:
        title = (data.get("title") or "").strip()
        if not title:
            return error("Book title is required.")
        page_count = data.get("page_count")
        try:
            page_count = int(page_count) if page_count is not None else None
        except (TypeError, ValueError):
            return error("Page count must be a number.")
        if page_count is not None and page_count < 1:
            page_count = None

        book = Book(
            google_volume_id=google_id,
            title=title[:500],
            authors=(data.get("authors") or "")[:1000],
            description=data.get("description") or "",
            thumbnail=data.get("thumbnail") or "",
            page_count=page_count,
        )
        db.session.add(book)
        try:
            db.session.flush()
        except IntegrityError:
            db.session.rollback()
            book = Book.query.filter_by(google_volume_id=google_id).first()

    user_id = current_user_id()
    existing = UserBook.query.filter_by(user_id=user_id, book_id=book.id).first()
    if existing:
        return error("This book is already on your bookshelf.", 409)

    entry = UserBook(user_id=user_id, book_id=book.id, status=status)
    db.session.add(entry)
    db.session.commit()
    return jsonify(entry.to_dict()), 201


@api.patch("/books/<int:entry_id>")
@jwt_required()
def update_book(entry_id):
    entry = UserBook.query.filter_by(
        id=entry_id, user_id=current_user_id()
    ).first()
    if not entry:
        return error("Book not found on your bookshelf.", 404)

    data = request.get_json(silent=True) or {}
    if "status" in data:
        if data["status"] not in VALID_STATUSES:
            return error("Choose a valid reading status.")
        entry.status = data["status"]

    if "current_page" in data:
        try:
            page = int(data["current_page"])
        except (TypeError, ValueError):
            return error("Current page must be a whole number.")
        if page < 0:
            return error("Current page cannot be negative.")
        if entry.book.page_count and page > entry.book.page_count:
            return error("Current page cannot exceed the book's page count.")
        entry.current_page = page

    db.session.commit()
    return jsonify(entry.to_dict())


@api.delete("/books/<int:entry_id>")
@jwt_required()
def delete_book(entry_id):
    entry = UserBook.query.filter_by(
        id=entry_id, user_id=current_user_id()
    ).first()
    if not entry:
        return error("Book not found on your bookshelf.", 404)
    db.session.delete(entry)
    db.session.commit()
    return jsonify({"message": "Book removed from your bookshelf."})
