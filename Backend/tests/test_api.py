import pytest
from app import create_app
from app.extensions import db


@pytest.fixture()
def client():
    app = create_app({
        "TESTING": True,
        "SQLALCHEMY_DATABASE_URI": "sqlite://",
        "JWT_SECRET_KEY": "test-secret-key-that-is-at-least-32-bytes",
        "FRONTEND_ORIGIN": "http://localhost:5173",
    })
    with app.test_client() as client:
        yield client
    with app.app_context():
        db.drop_all()


def register_and_get_token(client):
    response = client.post("/api/auth/register", json={
        "email": "reader@example.com",
        "password": "password123",
    })
    assert response.status_code == 201
    return response.get_json()["token"]


def test_register_and_login(client):
    register_and_get_token(client)
    response = client.post("/api/auth/login", json={
        "email": "reader@example.com",
        "password": "password123",
    })
    assert response.status_code == 200
    assert "token" in response.get_json()


def test_reject_short_password(client):
    response = client.post("/api/auth/register", json={
        "email": "reader@example.com",
        "password": "short",
    })
    assert response.status_code == 400


def test_add_list_update_and_delete_book(client):
    token = register_and_get_token(client)
    headers = {"Authorization": f"Bearer {token}"}
    book = {
        "google_volume_id": "test-volume-1",
        "title": "A Test Book",
        "authors": "Test Author",
        "page_count": 200,
    }

    added = client.post("/api/books", json=book, headers=headers)
    assert added.status_code == 201
    entry_id = added.get_json()["id"]

    listed = client.get("/api/books", headers=headers)
    assert listed.status_code == 200
    assert len(listed.get_json()) == 1

    updated = client.patch(
        f"/api/books/{entry_id}",
        json={"status": "Currently Reading", "current_page": 50},
        headers=headers,
    )
    assert updated.status_code == 200
    assert updated.get_json()["progress"] == 25

    deleted = client.delete(f"/api/books/{entry_id}", headers=headers)
    assert deleted.status_code == 200
    assert client.get("/api/books", headers=headers).get_json() == []


def test_bookshelf_requires_authentication(client):
    response = client.get("/api/books")
    assert response.status_code == 401
