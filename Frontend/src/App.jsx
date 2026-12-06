import { useEffect, useMemo, useState } from "react";

const STATUSES = ["Want to Read", "Currently Reading", "Finished"];
const API = import.meta.env.VITE_API_URL || "/api";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("booktracker_token"));
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState("All Books");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const headers = useMemo(() => ({
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  }), [token]);

  async function api(path, options = {}) {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: { ...headers, ...(options.headers || {}) }
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Something went wrong.");
    return data;
  }

  async function loadBooks() {
    const data = await api("/books");
    setBooks(data);
  }

  useEffect(() => {
    if (!token) return;
    api("/auth/me")
      .then((account) => {
        setUser(account);
        return loadBooks();
      })
      .catch(() => logout());
    // Initial session check; api uses the current token.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function handleAuth(event) {
    event.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const data = await api(`/auth/${authMode}`, {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      localStorage.setItem("booktracker_token", data.token);
      setToken(data.token);
      setUser(data.user);
      setPassword("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    localStorage.removeItem("booktracker_token");
    setToken(null);
    setUser(null);
    setBooks([]);
    setResults([]);
  }

  async function searchBooks(event) {
    event.preventDefault();
    if (query.trim().length < 2) {
      setMessage("Enter at least two characters to search.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const data = await api(`/books/search?q=${encodeURIComponent(query.trim())}`);
      setResults(data);
      if (data.length === 0) setMessage("No books found. Try another search.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function addBook(book) {
    setMessage("");
    try {
      await api("/books", { method: "POST", body: JSON.stringify(book) });
      await loadBooks();
      setMessage(`Added "${book.title}" to your bookshelf.`);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function updateBook(id, changes) {
    try {
      await api(`/books/${id}`, {
        method: "PATCH",
        body: JSON.stringify(changes)
      });
      await loadBooks();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function removeBook(id) {
    if (!window.confirm("Remove this book from your bookshelf?")) return;
    try {
      await api(`/books/${id}`, { method: "DELETE" });
      await loadBooks();
      setMessage("Book removed.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  const visibleBooks = books.filter((entry) =>
    filter === "All Books" ? true : entry.status === filter
  );

  if (!token) {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <div className="brand-mark">B</div>
          <p className="eyebrow">YOUR PERSONAL READING SPACE</p>
          <h1>BookTracker</h1>
          <p className="muted">Keep your books organized and your reading progress in one place.</p>
          <div className="tabs">
            <button className={authMode === "login" ? "tab active" : "tab"} onClick={() => setAuthMode("login")}>Log in</button>
            <button className={authMode === "register" ? "tab active" : "tab"} onClick={() => setAuthMode("register")}>Create account</button>
          </div>
          <form onSubmit={handleAuth} className="form-stack">
            <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" /></label>
            <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength="8" placeholder="At least 8 characters" /></label>
            <button className="primary full" disabled={busy}>{busy ? "Please wait..." : authMode === "login" ? "Log in" : "Create account"}</button>
          </form>
          {message && <p className="message" role="alert">{message}</p>}
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark small">B</span> BookTracker</a>
        <div className="account">
          <span>{user?.email || "Reader"}</span>
          <button className="quiet-button" onClick={logout}>Log out</button>
        </div>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">YOUR READING LIBRARY</p>
          <h1>A little progress adds up.</h1>
          <p className="muted">Find your next read and keep track of every page.</p>
        </div>
        <div className="stats">
          <div><strong>{books.length}</strong><span>Total books</span></div>
          <div><strong>{books.filter((b) => b.status === "Finished").length}</strong><span>Finished</span></div>
        </div>
      </section>

      <section className="search-panel">
        <div className="section-heading">
          <div><p className="eyebrow">DISCOVER</p><h2>Find a book</h2></div>
        </div>
        <form className="search-form" onSubmit={searchBooks}>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title, author, or keyword..." aria-label="Search books" />
          <button className="primary" disabled={busy}>{busy ? "Searching..." : "Search books"}</button>
        </form>
        {results.length > 0 && (
          <div className="results-grid">
            {results.map((book) => (
              <article className="result-card" key={book.google_volume_id}>
                <BookCover book={book} />
                <div className="result-info">
                  <h3>{book.title}</h3>
                  <p className="muted">{book.authors || "Author not listed"}</p>
                  <p className="small-muted">{book.page_count ? `${book.page_count} pages` : "Page count unavailable"}</p>
                  <button className="secondary" onClick={() => addBook(book)}>+ Add to My Books</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="library-section">
        <div className="section-heading library-heading">
          <div><p className="eyebrow">YOUR COLLECTION</p><h2>My bookshelf</h2></div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter bookshelf">
            <option>All Books</option>
            {STATUSES.map((status) => <option key={status}>{status}</option>)}
          </select>
        </div>

        {visibleBooks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">▤</div>
            <h3>Your shelf is waiting</h3>
            <p className="muted">Search for a book above and add it to get started.</p>
          </div>
        ) : (
          <div className="books-grid">
            {visibleBooks.map((entry) => (
              <article className="book-card" key={entry.id}>
                <div className="book-top">
                  <BookCover book={entry.book} />
                  <div className="book-details">
                    <span className={`status status-${entry.status.toLowerCase().replaceAll(" ", "-")}`}>{entry.status}</span>
                    <h3>{entry.book.title}</h3>
                    <p className="muted">{entry.book.authors || "Author not listed"}</p>
                    <p className="small-muted">{entry.page_count ? `${entry.page_count} pages` : "Page count unavailable"}</p>
                  </div>
                </div>
                <label className="status-label">Reading status
                  <select value={entry.status} onChange={(e) => updateBook(entry.id, { status: e.target.value })}>
                    {STATUSES.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </label>
                <label className="status-label">Current page
                  <div className="page-control">
                    <input type="number" min="0" max={entry.page_count || undefined} defaultValue={entry.current_page} id={`page-${entry.id}`} />
                    <button className="secondary save-button" onClick={() => {
                      const value = document.getElementById(`page-${entry.id}`).value;
                      updateBook(entry.id, { current_page: Number(value) });
                    }}>Save</button>
                  </div>
                </label>
                <div className="progress-row"><span>Reading progress</span><strong>{entry.progress}%</strong></div>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${entry.progress}%` }} /></div>
                <button className="remove-button" onClick={() => removeBook(entry.id)}>Remove book</button>
              </article>
            ))}
          </div>
        )}
      </section>
      {message && <div className="toast" role="status">{message}<button onClick={() => setMessage("")} aria-label="Dismiss message">×</button></div>}
      <footer>BookTracker <span>·</span> Made for readers</footer>
    </main>
  );
}

function BookCover({ book }) {
  return book.thumbnail ? (
    <img className="cover" src={book.thumbnail.replace("http://", "https://")} alt={`Cover of ${book.title}`} />
  ) : (
    <div className="cover cover-placeholder" aria-label="No cover available">BOOK</div>
  );
}
