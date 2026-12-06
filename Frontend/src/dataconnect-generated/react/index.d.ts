import { CreateUserData, UpdateUserData, UpdateUserVariables, DeleteUserData, GetUserData, ListUsersData, CreateBookData, CreateBookVariables, UpdateBookData, UpdateBookVariables, DeleteBookData, DeleteBookVariables, GetBookData, GetBookVariables, ListBooksData, CreateAuthorData, CreateAuthorVariables, UpdateAuthorData, UpdateAuthorVariables, DeleteAuthorData, DeleteAuthorVariables, GetAuthorData, GetAuthorVariables, ListAuthorsData, CreateGenreData, CreateGenreVariables, UpdateGenreData, UpdateGenreVariables, DeleteGenreData, DeleteGenreVariables, GetGenreData, GetGenreVariables, ListGenresData, CreateShelfEntryData, CreateShelfEntryVariables, UpdateShelfEntryData, UpdateShelfEntryVariables, DeleteShelfEntryData, DeleteShelfEntryVariables, GetShelfEntryData, GetShelfEntryVariables, ListMyShelfData, CreateReadingSessionData, CreateReadingSessionVariables, UpdateReadingSessionData, UpdateReadingSessionVariables, DeleteReadingSessionData, DeleteReadingSessionVariables, GetReadingSessionData, GetReadingSessionVariables, ListReadingSessionsData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateUser(options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;
export function useCreateUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;

export function useUpdateUser(options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, UpdateUserVariables | void>): UseDataConnectMutationResult<UpdateUserData, UpdateUserVariables>;
export function useUpdateUser(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, UpdateUserVariables | void>): UseDataConnectMutationResult<UpdateUserData, UpdateUserVariables>;

export function useDeleteUser(options?: useDataConnectMutationOptions<DeleteUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteUserData, undefined>;
export function useDeleteUser(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteUserData, undefined>;

export function useGetUser(options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;
export function useGetUser(dc: DataConnect, options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;

export function useListUsers(options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;
export function useListUsers(dc: DataConnect, options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;

export function useCreateBook(options?: useDataConnectMutationOptions<CreateBookData, FirebaseError, CreateBookVariables>): UseDataConnectMutationResult<CreateBookData, CreateBookVariables>;
export function useCreateBook(dc: DataConnect, options?: useDataConnectMutationOptions<CreateBookData, FirebaseError, CreateBookVariables>): UseDataConnectMutationResult<CreateBookData, CreateBookVariables>;

export function useUpdateBook(options?: useDataConnectMutationOptions<UpdateBookData, FirebaseError, UpdateBookVariables>): UseDataConnectMutationResult<UpdateBookData, UpdateBookVariables>;
export function useUpdateBook(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateBookData, FirebaseError, UpdateBookVariables>): UseDataConnectMutationResult<UpdateBookData, UpdateBookVariables>;

export function useDeleteBook(options?: useDataConnectMutationOptions<DeleteBookData, FirebaseError, DeleteBookVariables>): UseDataConnectMutationResult<DeleteBookData, DeleteBookVariables>;
export function useDeleteBook(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteBookData, FirebaseError, DeleteBookVariables>): UseDataConnectMutationResult<DeleteBookData, DeleteBookVariables>;

export function useGetBook(vars: GetBookVariables, options?: useDataConnectQueryOptions<GetBookData>): UseDataConnectQueryResult<GetBookData, GetBookVariables>;
export function useGetBook(dc: DataConnect, vars: GetBookVariables, options?: useDataConnectQueryOptions<GetBookData>): UseDataConnectQueryResult<GetBookData, GetBookVariables>;

export function useListBooks(options?: useDataConnectQueryOptions<ListBooksData>): UseDataConnectQueryResult<ListBooksData, undefined>;
export function useListBooks(dc: DataConnect, options?: useDataConnectQueryOptions<ListBooksData>): UseDataConnectQueryResult<ListBooksData, undefined>;

export function useCreateAuthor(options?: useDataConnectMutationOptions<CreateAuthorData, FirebaseError, CreateAuthorVariables>): UseDataConnectMutationResult<CreateAuthorData, CreateAuthorVariables>;
export function useCreateAuthor(dc: DataConnect, options?: useDataConnectMutationOptions<CreateAuthorData, FirebaseError, CreateAuthorVariables>): UseDataConnectMutationResult<CreateAuthorData, CreateAuthorVariables>;

export function useUpdateAuthor(options?: useDataConnectMutationOptions<UpdateAuthorData, FirebaseError, UpdateAuthorVariables>): UseDataConnectMutationResult<UpdateAuthorData, UpdateAuthorVariables>;
export function useUpdateAuthor(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateAuthorData, FirebaseError, UpdateAuthorVariables>): UseDataConnectMutationResult<UpdateAuthorData, UpdateAuthorVariables>;

export function useDeleteAuthor(options?: useDataConnectMutationOptions<DeleteAuthorData, FirebaseError, DeleteAuthorVariables>): UseDataConnectMutationResult<DeleteAuthorData, DeleteAuthorVariables>;
export function useDeleteAuthor(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteAuthorData, FirebaseError, DeleteAuthorVariables>): UseDataConnectMutationResult<DeleteAuthorData, DeleteAuthorVariables>;

export function useGetAuthor(vars: GetAuthorVariables, options?: useDataConnectQueryOptions<GetAuthorData>): UseDataConnectQueryResult<GetAuthorData, GetAuthorVariables>;
export function useGetAuthor(dc: DataConnect, vars: GetAuthorVariables, options?: useDataConnectQueryOptions<GetAuthorData>): UseDataConnectQueryResult<GetAuthorData, GetAuthorVariables>;

export function useListAuthors(options?: useDataConnectQueryOptions<ListAuthorsData>): UseDataConnectQueryResult<ListAuthorsData, undefined>;
export function useListAuthors(dc: DataConnect, options?: useDataConnectQueryOptions<ListAuthorsData>): UseDataConnectQueryResult<ListAuthorsData, undefined>;

export function useCreateGenre(options?: useDataConnectMutationOptions<CreateGenreData, FirebaseError, CreateGenreVariables>): UseDataConnectMutationResult<CreateGenreData, CreateGenreVariables>;
export function useCreateGenre(dc: DataConnect, options?: useDataConnectMutationOptions<CreateGenreData, FirebaseError, CreateGenreVariables>): UseDataConnectMutationResult<CreateGenreData, CreateGenreVariables>;

export function useUpdateGenre(options?: useDataConnectMutationOptions<UpdateGenreData, FirebaseError, UpdateGenreVariables>): UseDataConnectMutationResult<UpdateGenreData, UpdateGenreVariables>;
export function useUpdateGenre(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateGenreData, FirebaseError, UpdateGenreVariables>): UseDataConnectMutationResult<UpdateGenreData, UpdateGenreVariables>;

export function useDeleteGenre(options?: useDataConnectMutationOptions<DeleteGenreData, FirebaseError, DeleteGenreVariables>): UseDataConnectMutationResult<DeleteGenreData, DeleteGenreVariables>;
export function useDeleteGenre(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteGenreData, FirebaseError, DeleteGenreVariables>): UseDataConnectMutationResult<DeleteGenreData, DeleteGenreVariables>;

export function useGetGenre(vars: GetGenreVariables, options?: useDataConnectQueryOptions<GetGenreData>): UseDataConnectQueryResult<GetGenreData, GetGenreVariables>;
export function useGetGenre(dc: DataConnect, vars: GetGenreVariables, options?: useDataConnectQueryOptions<GetGenreData>): UseDataConnectQueryResult<GetGenreData, GetGenreVariables>;

export function useListGenres(options?: useDataConnectQueryOptions<ListGenresData>): UseDataConnectQueryResult<ListGenresData, undefined>;
export function useListGenres(dc: DataConnect, options?: useDataConnectQueryOptions<ListGenresData>): UseDataConnectQueryResult<ListGenresData, undefined>;

export function useCreateShelfEntry(options?: useDataConnectMutationOptions<CreateShelfEntryData, FirebaseError, CreateShelfEntryVariables>): UseDataConnectMutationResult<CreateShelfEntryData, CreateShelfEntryVariables>;
export function useCreateShelfEntry(dc: DataConnect, options?: useDataConnectMutationOptions<CreateShelfEntryData, FirebaseError, CreateShelfEntryVariables>): UseDataConnectMutationResult<CreateShelfEntryData, CreateShelfEntryVariables>;

export function useUpdateShelfEntry(options?: useDataConnectMutationOptions<UpdateShelfEntryData, FirebaseError, UpdateShelfEntryVariables>): UseDataConnectMutationResult<UpdateShelfEntryData, UpdateShelfEntryVariables>;
export function useUpdateShelfEntry(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateShelfEntryData, FirebaseError, UpdateShelfEntryVariables>): UseDataConnectMutationResult<UpdateShelfEntryData, UpdateShelfEntryVariables>;

export function useDeleteShelfEntry(options?: useDataConnectMutationOptions<DeleteShelfEntryData, FirebaseError, DeleteShelfEntryVariables>): UseDataConnectMutationResult<DeleteShelfEntryData, DeleteShelfEntryVariables>;
export function useDeleteShelfEntry(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteShelfEntryData, FirebaseError, DeleteShelfEntryVariables>): UseDataConnectMutationResult<DeleteShelfEntryData, DeleteShelfEntryVariables>;

export function useGetShelfEntry(vars: GetShelfEntryVariables, options?: useDataConnectQueryOptions<GetShelfEntryData>): UseDataConnectQueryResult<GetShelfEntryData, GetShelfEntryVariables>;
export function useGetShelfEntry(dc: DataConnect, vars: GetShelfEntryVariables, options?: useDataConnectQueryOptions<GetShelfEntryData>): UseDataConnectQueryResult<GetShelfEntryData, GetShelfEntryVariables>;

export function useListMyShelf(options?: useDataConnectQueryOptions<ListMyShelfData>): UseDataConnectQueryResult<ListMyShelfData, undefined>;
export function useListMyShelf(dc: DataConnect, options?: useDataConnectQueryOptions<ListMyShelfData>): UseDataConnectQueryResult<ListMyShelfData, undefined>;

export function useCreateReadingSession(options?: useDataConnectMutationOptions<CreateReadingSessionData, FirebaseError, CreateReadingSessionVariables>): UseDataConnectMutationResult<CreateReadingSessionData, CreateReadingSessionVariables>;
export function useCreateReadingSession(dc: DataConnect, options?: useDataConnectMutationOptions<CreateReadingSessionData, FirebaseError, CreateReadingSessionVariables>): UseDataConnectMutationResult<CreateReadingSessionData, CreateReadingSessionVariables>;

export function useUpdateReadingSession(options?: useDataConnectMutationOptions<UpdateReadingSessionData, FirebaseError, UpdateReadingSessionVariables>): UseDataConnectMutationResult<UpdateReadingSessionData, UpdateReadingSessionVariables>;
export function useUpdateReadingSession(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateReadingSessionData, FirebaseError, UpdateReadingSessionVariables>): UseDataConnectMutationResult<UpdateReadingSessionData, UpdateReadingSessionVariables>;

export function useDeleteReadingSession(options?: useDataConnectMutationOptions<DeleteReadingSessionData, FirebaseError, DeleteReadingSessionVariables>): UseDataConnectMutationResult<DeleteReadingSessionData, DeleteReadingSessionVariables>;
export function useDeleteReadingSession(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteReadingSessionData, FirebaseError, DeleteReadingSessionVariables>): UseDataConnectMutationResult<DeleteReadingSessionData, DeleteReadingSessionVariables>;

export function useGetReadingSession(vars: GetReadingSessionVariables, options?: useDataConnectQueryOptions<GetReadingSessionData>): UseDataConnectQueryResult<GetReadingSessionData, GetReadingSessionVariables>;
export function useGetReadingSession(dc: DataConnect, vars: GetReadingSessionVariables, options?: useDataConnectQueryOptions<GetReadingSessionData>): UseDataConnectQueryResult<GetReadingSessionData, GetReadingSessionVariables>;

export function useListReadingSessions(options?: useDataConnectQueryOptions<ListReadingSessionsData>): UseDataConnectQueryResult<ListReadingSessionsData, undefined>;
export function useListReadingSessions(dc: DataConnect, options?: useDataConnectQueryOptions<ListReadingSessionsData>): UseDataConnectQueryResult<ListReadingSessionsData, undefined>;
