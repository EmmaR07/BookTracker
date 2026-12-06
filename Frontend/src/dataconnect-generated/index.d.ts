import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Author_Key {
  id: UUIDString;
  __typename?: 'Author_Key';
}

export interface BookGenre_Key {
  bookId: UUIDString;
  genreId: UUIDString;
  __typename?: 'BookGenre_Key';
}

export interface Book_Key {
  id: UUIDString;
  __typename?: 'Book_Key';
}

export interface CreateAuthorData {
  author_insert: Author_Key;
}

export interface CreateAuthorVariables {
  name: string;
}

export interface CreateBookData {
  book_insert: Book_Key;
}

export interface CreateBookVariables {
  googleBooksId: string;
  title: string;
  authorId: UUIDString;
  coverImageUrl: string;
}

export interface CreateGenreData {
  genre_insert: Genre_Key;
}

export interface CreateGenreVariables {
  name: string;
}

export interface CreateReadingSessionData {
  readingSession_insert: ReadingSession_Key;
}

export interface CreateReadingSessionVariables {
  shelfEntryId: UUIDString;
  pagesRead: number;
}

export interface CreateShelfEntryData {
  shelfEntry_insert: ShelfEntry_Key;
}

export interface CreateShelfEntryVariables {
  status: string;
  bookId: UUIDString;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface DeleteAuthorData {
  author_delete?: Author_Key | null;
}

export interface DeleteAuthorVariables {
  id: UUIDString;
}

export interface DeleteBookData {
  book_delete?: Book_Key | null;
}

export interface DeleteBookVariables {
  id: UUIDString;
}

export interface DeleteGenreData {
  genre_delete?: Genre_Key | null;
}

export interface DeleteGenreVariables {
  id: UUIDString;
}

export interface DeleteReadingSessionData {
  readingSession_delete?: ReadingSession_Key | null;
}

export interface DeleteReadingSessionVariables {
  id: UUIDString;
}

export interface DeleteShelfEntryData {
  shelfEntry_delete?: ShelfEntry_Key | null;
}

export interface DeleteShelfEntryVariables {
  id: UUIDString;
}

export interface DeleteUserData {
  user_delete?: User_Key | null;
}

export interface Genre_Key {
  id: UUIDString;
  __typename?: 'Genre_Key';
}

export interface GetAuthorData {
  author?: {
    name: string;
  };
}

export interface GetAuthorVariables {
  id: UUIDString;
}

export interface GetBookData {
  book?: {
    title: string;
    author: {
      name: string;
    };
  };
}

export interface GetBookVariables {
  id: UUIDString;
}

export interface GetGenreData {
  genre?: {
    name: string;
  };
}

export interface GetGenreVariables {
  id: UUIDString;
}

export interface GetReadingSessionData {
  readingSession?: {
    pagesRead: number;
  };
}

export interface GetReadingSessionVariables {
  id: UUIDString;
}

export interface GetShelfEntryData {
  shelfEntry?: {
    status: string;
    book: {
      title: string;
    };
  };
}

export interface GetShelfEntryVariables {
  id: UUIDString;
}

export interface GetUserData {
  user?: {
    email: string;
    username: string;
    bio?: string | null;
  };
}

export interface ListAuthorsData {
  authors: ({
    name: string;
  })[];
}

export interface ListBooksData {
  books: ({
    title: string;
  })[];
}

export interface ListGenresData {
  genres: ({
    name: string;
  })[];
}

export interface ListMyShelfData {
  shelfEntries: ({
    status: string;
    book: {
      title: string;
    };
  })[];
}

export interface ListReadingSessionsData {
  readingSessions: ({
    pagesRead: number;
  })[];
}

export interface ListUsersData {
  users: ({
    username: string;
    bio?: string | null;
  })[];
}

export interface ReadingSession_Key {
  id: UUIDString;
  __typename?: 'ReadingSession_Key';
}

export interface ShelfEntry_Key {
  id: UUIDString;
  __typename?: 'ShelfEntry_Key';
}

export interface UpdateAuthorData {
  author_update?: Author_Key | null;
}

export interface UpdateAuthorVariables {
  id: UUIDString;
  biography?: string | null;
}

export interface UpdateBookData {
  book_update?: Book_Key | null;
}

export interface UpdateBookVariables {
  id: UUIDString;
  pageCount?: number | null;
}

export interface UpdateGenreData {
  genre_update?: Genre_Key | null;
}

export interface UpdateGenreVariables {
  id: UUIDString;
  description?: string | null;
}

export interface UpdateReadingSessionData {
  readingSession_update?: ReadingSession_Key | null;
}

export interface UpdateReadingSessionVariables {
  id: UUIDString;
  pagesRead: number;
}

export interface UpdateShelfEntryData {
  shelfEntry_update?: ShelfEntry_Key | null;
}

export interface UpdateShelfEntryVariables {
  id: UUIDString;
  progressPercentage?: number | null;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserVariables {
  bio?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface DeleteUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
  operationName: string;
}
export const deleteUserRef: DeleteUserRef;

export function deleteUser(): MutationPromise<DeleteUserData, undefined>;
export function deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface GetUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
  operationName: string;
}
export const getUserRef: GetUserRef;

export function getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;
export function getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface ListUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
  operationName: string;
}
export const listUsersRef: ListUsersRef;

export function listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;
export function listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface CreateBookRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateBookVariables): MutationRef<CreateBookData, CreateBookVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateBookVariables): MutationRef<CreateBookData, CreateBookVariables>;
  operationName: string;
}
export const createBookRef: CreateBookRef;

export function createBook(vars: CreateBookVariables): MutationPromise<CreateBookData, CreateBookVariables>;
export function createBook(dc: DataConnect, vars: CreateBookVariables): MutationPromise<CreateBookData, CreateBookVariables>;

interface UpdateBookRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateBookVariables): MutationRef<UpdateBookData, UpdateBookVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateBookVariables): MutationRef<UpdateBookData, UpdateBookVariables>;
  operationName: string;
}
export const updateBookRef: UpdateBookRef;

export function updateBook(vars: UpdateBookVariables): MutationPromise<UpdateBookData, UpdateBookVariables>;
export function updateBook(dc: DataConnect, vars: UpdateBookVariables): MutationPromise<UpdateBookData, UpdateBookVariables>;

interface DeleteBookRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteBookVariables): MutationRef<DeleteBookData, DeleteBookVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteBookVariables): MutationRef<DeleteBookData, DeleteBookVariables>;
  operationName: string;
}
export const deleteBookRef: DeleteBookRef;

export function deleteBook(vars: DeleteBookVariables): MutationPromise<DeleteBookData, DeleteBookVariables>;
export function deleteBook(dc: DataConnect, vars: DeleteBookVariables): MutationPromise<DeleteBookData, DeleteBookVariables>;

interface GetBookRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBookVariables): QueryRef<GetBookData, GetBookVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetBookVariables): QueryRef<GetBookData, GetBookVariables>;
  operationName: string;
}
export const getBookRef: GetBookRef;

export function getBook(vars: GetBookVariables, options?: ExecuteQueryOptions): QueryPromise<GetBookData, GetBookVariables>;
export function getBook(dc: DataConnect, vars: GetBookVariables, options?: ExecuteQueryOptions): QueryPromise<GetBookData, GetBookVariables>;

interface ListBooksRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListBooksData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListBooksData, undefined>;
  operationName: string;
}
export const listBooksRef: ListBooksRef;

export function listBooks(options?: ExecuteQueryOptions): QueryPromise<ListBooksData, undefined>;
export function listBooks(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListBooksData, undefined>;

interface CreateAuthorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAuthorVariables): MutationRef<CreateAuthorData, CreateAuthorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAuthorVariables): MutationRef<CreateAuthorData, CreateAuthorVariables>;
  operationName: string;
}
export const createAuthorRef: CreateAuthorRef;

export function createAuthor(vars: CreateAuthorVariables): MutationPromise<CreateAuthorData, CreateAuthorVariables>;
export function createAuthor(dc: DataConnect, vars: CreateAuthorVariables): MutationPromise<CreateAuthorData, CreateAuthorVariables>;

interface UpdateAuthorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAuthorVariables): MutationRef<UpdateAuthorData, UpdateAuthorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateAuthorVariables): MutationRef<UpdateAuthorData, UpdateAuthorVariables>;
  operationName: string;
}
export const updateAuthorRef: UpdateAuthorRef;

export function updateAuthor(vars: UpdateAuthorVariables): MutationPromise<UpdateAuthorData, UpdateAuthorVariables>;
export function updateAuthor(dc: DataConnect, vars: UpdateAuthorVariables): MutationPromise<UpdateAuthorData, UpdateAuthorVariables>;

interface DeleteAuthorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAuthorVariables): MutationRef<DeleteAuthorData, DeleteAuthorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteAuthorVariables): MutationRef<DeleteAuthorData, DeleteAuthorVariables>;
  operationName: string;
}
export const deleteAuthorRef: DeleteAuthorRef;

export function deleteAuthor(vars: DeleteAuthorVariables): MutationPromise<DeleteAuthorData, DeleteAuthorVariables>;
export function deleteAuthor(dc: DataConnect, vars: DeleteAuthorVariables): MutationPromise<DeleteAuthorData, DeleteAuthorVariables>;

interface GetAuthorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAuthorVariables): QueryRef<GetAuthorData, GetAuthorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAuthorVariables): QueryRef<GetAuthorData, GetAuthorVariables>;
  operationName: string;
}
export const getAuthorRef: GetAuthorRef;

export function getAuthor(vars: GetAuthorVariables, options?: ExecuteQueryOptions): QueryPromise<GetAuthorData, GetAuthorVariables>;
export function getAuthor(dc: DataConnect, vars: GetAuthorVariables, options?: ExecuteQueryOptions): QueryPromise<GetAuthorData, GetAuthorVariables>;

interface ListAuthorsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAuthorsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAuthorsData, undefined>;
  operationName: string;
}
export const listAuthorsRef: ListAuthorsRef;

export function listAuthors(options?: ExecuteQueryOptions): QueryPromise<ListAuthorsData, undefined>;
export function listAuthors(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAuthorsData, undefined>;

interface CreateGenreRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGenreVariables): MutationRef<CreateGenreData, CreateGenreVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateGenreVariables): MutationRef<CreateGenreData, CreateGenreVariables>;
  operationName: string;
}
export const createGenreRef: CreateGenreRef;

export function createGenre(vars: CreateGenreVariables): MutationPromise<CreateGenreData, CreateGenreVariables>;
export function createGenre(dc: DataConnect, vars: CreateGenreVariables): MutationPromise<CreateGenreData, CreateGenreVariables>;

interface UpdateGenreRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateGenreVariables): MutationRef<UpdateGenreData, UpdateGenreVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateGenreVariables): MutationRef<UpdateGenreData, UpdateGenreVariables>;
  operationName: string;
}
export const updateGenreRef: UpdateGenreRef;

export function updateGenre(vars: UpdateGenreVariables): MutationPromise<UpdateGenreData, UpdateGenreVariables>;
export function updateGenre(dc: DataConnect, vars: UpdateGenreVariables): MutationPromise<UpdateGenreData, UpdateGenreVariables>;

interface DeleteGenreRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteGenreVariables): MutationRef<DeleteGenreData, DeleteGenreVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteGenreVariables): MutationRef<DeleteGenreData, DeleteGenreVariables>;
  operationName: string;
}
export const deleteGenreRef: DeleteGenreRef;

export function deleteGenre(vars: DeleteGenreVariables): MutationPromise<DeleteGenreData, DeleteGenreVariables>;
export function deleteGenre(dc: DataConnect, vars: DeleteGenreVariables): MutationPromise<DeleteGenreData, DeleteGenreVariables>;

interface GetGenreRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetGenreVariables): QueryRef<GetGenreData, GetGenreVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetGenreVariables): QueryRef<GetGenreData, GetGenreVariables>;
  operationName: string;
}
export const getGenreRef: GetGenreRef;

export function getGenre(vars: GetGenreVariables, options?: ExecuteQueryOptions): QueryPromise<GetGenreData, GetGenreVariables>;
export function getGenre(dc: DataConnect, vars: GetGenreVariables, options?: ExecuteQueryOptions): QueryPromise<GetGenreData, GetGenreVariables>;

interface ListGenresRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGenresData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListGenresData, undefined>;
  operationName: string;
}
export const listGenresRef: ListGenresRef;

export function listGenres(options?: ExecuteQueryOptions): QueryPromise<ListGenresData, undefined>;
export function listGenres(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGenresData, undefined>;

interface CreateShelfEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateShelfEntryVariables): MutationRef<CreateShelfEntryData, CreateShelfEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateShelfEntryVariables): MutationRef<CreateShelfEntryData, CreateShelfEntryVariables>;
  operationName: string;
}
export const createShelfEntryRef: CreateShelfEntryRef;

export function createShelfEntry(vars: CreateShelfEntryVariables): MutationPromise<CreateShelfEntryData, CreateShelfEntryVariables>;
export function createShelfEntry(dc: DataConnect, vars: CreateShelfEntryVariables): MutationPromise<CreateShelfEntryData, CreateShelfEntryVariables>;

interface UpdateShelfEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateShelfEntryVariables): MutationRef<UpdateShelfEntryData, UpdateShelfEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateShelfEntryVariables): MutationRef<UpdateShelfEntryData, UpdateShelfEntryVariables>;
  operationName: string;
}
export const updateShelfEntryRef: UpdateShelfEntryRef;

export function updateShelfEntry(vars: UpdateShelfEntryVariables): MutationPromise<UpdateShelfEntryData, UpdateShelfEntryVariables>;
export function updateShelfEntry(dc: DataConnect, vars: UpdateShelfEntryVariables): MutationPromise<UpdateShelfEntryData, UpdateShelfEntryVariables>;

interface DeleteShelfEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteShelfEntryVariables): MutationRef<DeleteShelfEntryData, DeleteShelfEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteShelfEntryVariables): MutationRef<DeleteShelfEntryData, DeleteShelfEntryVariables>;
  operationName: string;
}
export const deleteShelfEntryRef: DeleteShelfEntryRef;

export function deleteShelfEntry(vars: DeleteShelfEntryVariables): MutationPromise<DeleteShelfEntryData, DeleteShelfEntryVariables>;
export function deleteShelfEntry(dc: DataConnect, vars: DeleteShelfEntryVariables): MutationPromise<DeleteShelfEntryData, DeleteShelfEntryVariables>;

interface GetShelfEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetShelfEntryVariables): QueryRef<GetShelfEntryData, GetShelfEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetShelfEntryVariables): QueryRef<GetShelfEntryData, GetShelfEntryVariables>;
  operationName: string;
}
export const getShelfEntryRef: GetShelfEntryRef;

export function getShelfEntry(vars: GetShelfEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetShelfEntryData, GetShelfEntryVariables>;
export function getShelfEntry(dc: DataConnect, vars: GetShelfEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetShelfEntryData, GetShelfEntryVariables>;

interface ListMyShelfRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyShelfData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMyShelfData, undefined>;
  operationName: string;
}
export const listMyShelfRef: ListMyShelfRef;

export function listMyShelf(options?: ExecuteQueryOptions): QueryPromise<ListMyShelfData, undefined>;
export function listMyShelf(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyShelfData, undefined>;

interface CreateReadingSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateReadingSessionVariables): MutationRef<CreateReadingSessionData, CreateReadingSessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateReadingSessionVariables): MutationRef<CreateReadingSessionData, CreateReadingSessionVariables>;
  operationName: string;
}
export const createReadingSessionRef: CreateReadingSessionRef;

export function createReadingSession(vars: CreateReadingSessionVariables): MutationPromise<CreateReadingSessionData, CreateReadingSessionVariables>;
export function createReadingSession(dc: DataConnect, vars: CreateReadingSessionVariables): MutationPromise<CreateReadingSessionData, CreateReadingSessionVariables>;

interface UpdateReadingSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateReadingSessionVariables): MutationRef<UpdateReadingSessionData, UpdateReadingSessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateReadingSessionVariables): MutationRef<UpdateReadingSessionData, UpdateReadingSessionVariables>;
  operationName: string;
}
export const updateReadingSessionRef: UpdateReadingSessionRef;

export function updateReadingSession(vars: UpdateReadingSessionVariables): MutationPromise<UpdateReadingSessionData, UpdateReadingSessionVariables>;
export function updateReadingSession(dc: DataConnect, vars: UpdateReadingSessionVariables): MutationPromise<UpdateReadingSessionData, UpdateReadingSessionVariables>;

interface DeleteReadingSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteReadingSessionVariables): MutationRef<DeleteReadingSessionData, DeleteReadingSessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteReadingSessionVariables): MutationRef<DeleteReadingSessionData, DeleteReadingSessionVariables>;
  operationName: string;
}
export const deleteReadingSessionRef: DeleteReadingSessionRef;

export function deleteReadingSession(vars: DeleteReadingSessionVariables): MutationPromise<DeleteReadingSessionData, DeleteReadingSessionVariables>;
export function deleteReadingSession(dc: DataConnect, vars: DeleteReadingSessionVariables): MutationPromise<DeleteReadingSessionData, DeleteReadingSessionVariables>;

interface GetReadingSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetReadingSessionVariables): QueryRef<GetReadingSessionData, GetReadingSessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetReadingSessionVariables): QueryRef<GetReadingSessionData, GetReadingSessionVariables>;
  operationName: string;
}
export const getReadingSessionRef: GetReadingSessionRef;

export function getReadingSession(vars: GetReadingSessionVariables, options?: ExecuteQueryOptions): QueryPromise<GetReadingSessionData, GetReadingSessionVariables>;
export function getReadingSession(dc: DataConnect, vars: GetReadingSessionVariables, options?: ExecuteQueryOptions): QueryPromise<GetReadingSessionData, GetReadingSessionVariables>;

interface ListReadingSessionsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListReadingSessionsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListReadingSessionsData, undefined>;
  operationName: string;
}
export const listReadingSessionsRef: ListReadingSessionsRef;

export function listReadingSessions(options?: ExecuteQueryOptions): QueryPromise<ListReadingSessionsData, undefined>;
export function listReadingSessions(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListReadingSessionsData, undefined>;

