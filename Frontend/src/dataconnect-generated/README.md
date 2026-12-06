# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetUser*](#getuser)
  - [*ListUsers*](#listusers)
  - [*GetBook*](#getbook)
  - [*ListBooks*](#listbooks)
  - [*GetAuthor*](#getauthor)
  - [*ListAuthors*](#listauthors)
  - [*GetGenre*](#getgenre)
  - [*ListGenres*](#listgenres)
  - [*GetShelfEntry*](#getshelfentry)
  - [*ListMyShelf*](#listmyshelf)
  - [*GetReadingSession*](#getreadingsession)
  - [*ListReadingSessions*](#listreadingsessions)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*UpdateUser*](#updateuser)
  - [*DeleteUser*](#deleteuser)
  - [*CreateBook*](#createbook)
  - [*UpdateBook*](#updatebook)
  - [*DeleteBook*](#deletebook)
  - [*CreateAuthor*](#createauthor)
  - [*UpdateAuthor*](#updateauthor)
  - [*DeleteAuthor*](#deleteauthor)
  - [*CreateGenre*](#creategenre)
  - [*UpdateGenre*](#updategenre)
  - [*DeleteGenre*](#deletegenre)
  - [*CreateShelfEntry*](#createshelfentry)
  - [*UpdateShelfEntry*](#updateshelfentry)
  - [*DeleteShelfEntry*](#deleteshelfentry)
  - [*CreateReadingSession*](#createreadingsession)
  - [*UpdateReadingSession*](#updatereadingsession)
  - [*DeleteReadingSession*](#deletereadingsession)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetUser
You can execute the `GetUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface GetUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
}
export const getUserRef: GetUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface GetUserRef {
  ...
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
}
export const getUserRef: GetUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserRef:
```typescript
const name = getUserRef.operationName;
console.log(name);
```

### Variables
The `GetUser` query has no variables.
### Return Type
Recall that executing the `GetUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserData {
  user?: {
    email: string;
    username: string;
    bio?: string | null;
  };
}
```
### Using `GetUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUser } from '@dataconnect/generated';


// Call the `getUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUser(dataConnect);

console.log(data.user);

// Or, you can use the `Promise` API.
getUser().then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserRef } from '@dataconnect/generated';


// Call the `getUserRef()` function to get a reference to the query.
const ref = getUserRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## ListUsers
You can execute the `ListUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUsersRef:
```typescript
const name = listUsersRef.operationName;
console.log(name);
```

### Variables
The `ListUsers` query has no variables.
### Return Type
Recall that executing the `ListUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListUsersData {
  users: ({
    username: string;
    bio?: string | null;
  })[];
}
```
### Using `ListUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUsers } from '@dataconnect/generated';


// Call the `listUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUsers(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
listUsers().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `ListUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUsersRef } from '@dataconnect/generated';


// Call the `listUsersRef()` function to get a reference to the query.
const ref = listUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetBook
You can execute the `GetBook` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getBook(vars: GetBookVariables, options?: ExecuteQueryOptions): QueryPromise<GetBookData, GetBookVariables>;

interface GetBookRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBookVariables): QueryRef<GetBookData, GetBookVariables>;
}
export const getBookRef: GetBookRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getBook(dc: DataConnect, vars: GetBookVariables, options?: ExecuteQueryOptions): QueryPromise<GetBookData, GetBookVariables>;

interface GetBookRef {
  ...
  (dc: DataConnect, vars: GetBookVariables): QueryRef<GetBookData, GetBookVariables>;
}
export const getBookRef: GetBookRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getBookRef:
```typescript
const name = getBookRef.operationName;
console.log(name);
```

### Variables
The `GetBook` query requires an argument of type `GetBookVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetBookVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetBook` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetBookData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetBookData {
  book?: {
    title: string;
    author: {
      name: string;
    };
  };
}
```
### Using `GetBook`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getBook, GetBookVariables } from '@dataconnect/generated';

// The `GetBook` query requires an argument of type `GetBookVariables`:
const getBookVars: GetBookVariables = {
  id: ..., 
};

// Call the `getBook()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getBook(getBookVars);
// Variables can be defined inline as well.
const { data } = await getBook({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getBook(dataConnect, getBookVars);

console.log(data.book);

// Or, you can use the `Promise` API.
getBook(getBookVars).then((response) => {
  const data = response.data;
  console.log(data.book);
});
```

### Using `GetBook`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getBookRef, GetBookVariables } from '@dataconnect/generated';

// The `GetBook` query requires an argument of type `GetBookVariables`:
const getBookVars: GetBookVariables = {
  id: ..., 
};

// Call the `getBookRef()` function to get a reference to the query.
const ref = getBookRef(getBookVars);
// Variables can be defined inline as well.
const ref = getBookRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getBookRef(dataConnect, getBookVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.book);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.book);
});
```

## ListBooks
You can execute the `ListBooks` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listBooks(options?: ExecuteQueryOptions): QueryPromise<ListBooksData, undefined>;

interface ListBooksRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListBooksData, undefined>;
}
export const listBooksRef: ListBooksRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listBooks(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListBooksData, undefined>;

interface ListBooksRef {
  ...
  (dc: DataConnect): QueryRef<ListBooksData, undefined>;
}
export const listBooksRef: ListBooksRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listBooksRef:
```typescript
const name = listBooksRef.operationName;
console.log(name);
```

### Variables
The `ListBooks` query has no variables.
### Return Type
Recall that executing the `ListBooks` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListBooksData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListBooksData {
  books: ({
    title: string;
  })[];
}
```
### Using `ListBooks`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listBooks } from '@dataconnect/generated';


// Call the `listBooks()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listBooks();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listBooks(dataConnect);

console.log(data.books);

// Or, you can use the `Promise` API.
listBooks().then((response) => {
  const data = response.data;
  console.log(data.books);
});
```

### Using `ListBooks`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listBooksRef } from '@dataconnect/generated';


// Call the `listBooksRef()` function to get a reference to the query.
const ref = listBooksRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listBooksRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.books);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.books);
});
```

## GetAuthor
You can execute the `GetAuthor` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getAuthor(vars: GetAuthorVariables, options?: ExecuteQueryOptions): QueryPromise<GetAuthorData, GetAuthorVariables>;

interface GetAuthorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAuthorVariables): QueryRef<GetAuthorData, GetAuthorVariables>;
}
export const getAuthorRef: GetAuthorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAuthor(dc: DataConnect, vars: GetAuthorVariables, options?: ExecuteQueryOptions): QueryPromise<GetAuthorData, GetAuthorVariables>;

interface GetAuthorRef {
  ...
  (dc: DataConnect, vars: GetAuthorVariables): QueryRef<GetAuthorData, GetAuthorVariables>;
}
export const getAuthorRef: GetAuthorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAuthorRef:
```typescript
const name = getAuthorRef.operationName;
console.log(name);
```

### Variables
The `GetAuthor` query requires an argument of type `GetAuthorVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAuthorVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetAuthor` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAuthorData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAuthorData {
  author?: {
    name: string;
  };
}
```
### Using `GetAuthor`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAuthor, GetAuthorVariables } from '@dataconnect/generated';

// The `GetAuthor` query requires an argument of type `GetAuthorVariables`:
const getAuthorVars: GetAuthorVariables = {
  id: ..., 
};

// Call the `getAuthor()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAuthor(getAuthorVars);
// Variables can be defined inline as well.
const { data } = await getAuthor({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAuthor(dataConnect, getAuthorVars);

console.log(data.author);

// Or, you can use the `Promise` API.
getAuthor(getAuthorVars).then((response) => {
  const data = response.data;
  console.log(data.author);
});
```

### Using `GetAuthor`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAuthorRef, GetAuthorVariables } from '@dataconnect/generated';

// The `GetAuthor` query requires an argument of type `GetAuthorVariables`:
const getAuthorVars: GetAuthorVariables = {
  id: ..., 
};

// Call the `getAuthorRef()` function to get a reference to the query.
const ref = getAuthorRef(getAuthorVars);
// Variables can be defined inline as well.
const ref = getAuthorRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAuthorRef(dataConnect, getAuthorVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.author);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.author);
});
```

## ListAuthors
You can execute the `ListAuthors` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAuthors(options?: ExecuteQueryOptions): QueryPromise<ListAuthorsData, undefined>;

interface ListAuthorsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAuthorsData, undefined>;
}
export const listAuthorsRef: ListAuthorsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAuthors(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAuthorsData, undefined>;

interface ListAuthorsRef {
  ...
  (dc: DataConnect): QueryRef<ListAuthorsData, undefined>;
}
export const listAuthorsRef: ListAuthorsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAuthorsRef:
```typescript
const name = listAuthorsRef.operationName;
console.log(name);
```

### Variables
The `ListAuthors` query has no variables.
### Return Type
Recall that executing the `ListAuthors` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAuthorsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAuthorsData {
  authors: ({
    name: string;
  })[];
}
```
### Using `ListAuthors`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAuthors } from '@dataconnect/generated';


// Call the `listAuthors()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAuthors();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAuthors(dataConnect);

console.log(data.authors);

// Or, you can use the `Promise` API.
listAuthors().then((response) => {
  const data = response.data;
  console.log(data.authors);
});
```

### Using `ListAuthors`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAuthorsRef } from '@dataconnect/generated';


// Call the `listAuthorsRef()` function to get a reference to the query.
const ref = listAuthorsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAuthorsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.authors);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.authors);
});
```

## GetGenre
You can execute the `GetGenre` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getGenre(vars: GetGenreVariables, options?: ExecuteQueryOptions): QueryPromise<GetGenreData, GetGenreVariables>;

interface GetGenreRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetGenreVariables): QueryRef<GetGenreData, GetGenreVariables>;
}
export const getGenreRef: GetGenreRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getGenre(dc: DataConnect, vars: GetGenreVariables, options?: ExecuteQueryOptions): QueryPromise<GetGenreData, GetGenreVariables>;

interface GetGenreRef {
  ...
  (dc: DataConnect, vars: GetGenreVariables): QueryRef<GetGenreData, GetGenreVariables>;
}
export const getGenreRef: GetGenreRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getGenreRef:
```typescript
const name = getGenreRef.operationName;
console.log(name);
```

### Variables
The `GetGenre` query requires an argument of type `GetGenreVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetGenreVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetGenre` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetGenreData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetGenreData {
  genre?: {
    name: string;
  };
}
```
### Using `GetGenre`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getGenre, GetGenreVariables } from '@dataconnect/generated';

// The `GetGenre` query requires an argument of type `GetGenreVariables`:
const getGenreVars: GetGenreVariables = {
  id: ..., 
};

// Call the `getGenre()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getGenre(getGenreVars);
// Variables can be defined inline as well.
const { data } = await getGenre({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getGenre(dataConnect, getGenreVars);

console.log(data.genre);

// Or, you can use the `Promise` API.
getGenre(getGenreVars).then((response) => {
  const data = response.data;
  console.log(data.genre);
});
```

### Using `GetGenre`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getGenreRef, GetGenreVariables } from '@dataconnect/generated';

// The `GetGenre` query requires an argument of type `GetGenreVariables`:
const getGenreVars: GetGenreVariables = {
  id: ..., 
};

// Call the `getGenreRef()` function to get a reference to the query.
const ref = getGenreRef(getGenreVars);
// Variables can be defined inline as well.
const ref = getGenreRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getGenreRef(dataConnect, getGenreVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.genre);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.genre);
});
```

## ListGenres
You can execute the `ListGenres` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listGenres(options?: ExecuteQueryOptions): QueryPromise<ListGenresData, undefined>;

interface ListGenresRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGenresData, undefined>;
}
export const listGenresRef: ListGenresRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listGenres(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGenresData, undefined>;

interface ListGenresRef {
  ...
  (dc: DataConnect): QueryRef<ListGenresData, undefined>;
}
export const listGenresRef: ListGenresRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listGenresRef:
```typescript
const name = listGenresRef.operationName;
console.log(name);
```

### Variables
The `ListGenres` query has no variables.
### Return Type
Recall that executing the `ListGenres` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListGenresData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListGenresData {
  genres: ({
    name: string;
  })[];
}
```
### Using `ListGenres`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listGenres } from '@dataconnect/generated';


// Call the `listGenres()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listGenres();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listGenres(dataConnect);

console.log(data.genres);

// Or, you can use the `Promise` API.
listGenres().then((response) => {
  const data = response.data;
  console.log(data.genres);
});
```

### Using `ListGenres`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listGenresRef } from '@dataconnect/generated';


// Call the `listGenresRef()` function to get a reference to the query.
const ref = listGenresRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listGenresRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.genres);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.genres);
});
```

## GetShelfEntry
You can execute the `GetShelfEntry` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getShelfEntry(vars: GetShelfEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetShelfEntryData, GetShelfEntryVariables>;

interface GetShelfEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetShelfEntryVariables): QueryRef<GetShelfEntryData, GetShelfEntryVariables>;
}
export const getShelfEntryRef: GetShelfEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getShelfEntry(dc: DataConnect, vars: GetShelfEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetShelfEntryData, GetShelfEntryVariables>;

interface GetShelfEntryRef {
  ...
  (dc: DataConnect, vars: GetShelfEntryVariables): QueryRef<GetShelfEntryData, GetShelfEntryVariables>;
}
export const getShelfEntryRef: GetShelfEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getShelfEntryRef:
```typescript
const name = getShelfEntryRef.operationName;
console.log(name);
```

### Variables
The `GetShelfEntry` query requires an argument of type `GetShelfEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetShelfEntryVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetShelfEntry` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetShelfEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetShelfEntryData {
  shelfEntry?: {
    status: string;
    book: {
      title: string;
    };
  };
}
```
### Using `GetShelfEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getShelfEntry, GetShelfEntryVariables } from '@dataconnect/generated';

// The `GetShelfEntry` query requires an argument of type `GetShelfEntryVariables`:
const getShelfEntryVars: GetShelfEntryVariables = {
  id: ..., 
};

// Call the `getShelfEntry()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getShelfEntry(getShelfEntryVars);
// Variables can be defined inline as well.
const { data } = await getShelfEntry({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getShelfEntry(dataConnect, getShelfEntryVars);

console.log(data.shelfEntry);

// Or, you can use the `Promise` API.
getShelfEntry(getShelfEntryVars).then((response) => {
  const data = response.data;
  console.log(data.shelfEntry);
});
```

### Using `GetShelfEntry`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getShelfEntryRef, GetShelfEntryVariables } from '@dataconnect/generated';

// The `GetShelfEntry` query requires an argument of type `GetShelfEntryVariables`:
const getShelfEntryVars: GetShelfEntryVariables = {
  id: ..., 
};

// Call the `getShelfEntryRef()` function to get a reference to the query.
const ref = getShelfEntryRef(getShelfEntryVars);
// Variables can be defined inline as well.
const ref = getShelfEntryRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getShelfEntryRef(dataConnect, getShelfEntryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.shelfEntry);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.shelfEntry);
});
```

## ListMyShelf
You can execute the `ListMyShelf` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMyShelf(options?: ExecuteQueryOptions): QueryPromise<ListMyShelfData, undefined>;

interface ListMyShelfRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyShelfData, undefined>;
}
export const listMyShelfRef: ListMyShelfRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMyShelf(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyShelfData, undefined>;

interface ListMyShelfRef {
  ...
  (dc: DataConnect): QueryRef<ListMyShelfData, undefined>;
}
export const listMyShelfRef: ListMyShelfRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMyShelfRef:
```typescript
const name = listMyShelfRef.operationName;
console.log(name);
```

### Variables
The `ListMyShelf` query has no variables.
### Return Type
Recall that executing the `ListMyShelf` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMyShelfData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMyShelfData {
  shelfEntries: ({
    status: string;
    book: {
      title: string;
    };
  })[];
}
```
### Using `ListMyShelf`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMyShelf } from '@dataconnect/generated';


// Call the `listMyShelf()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMyShelf();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMyShelf(dataConnect);

console.log(data.shelfEntries);

// Or, you can use the `Promise` API.
listMyShelf().then((response) => {
  const data = response.data;
  console.log(data.shelfEntries);
});
```

### Using `ListMyShelf`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMyShelfRef } from '@dataconnect/generated';


// Call the `listMyShelfRef()` function to get a reference to the query.
const ref = listMyShelfRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMyShelfRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.shelfEntries);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.shelfEntries);
});
```

## GetReadingSession
You can execute the `GetReadingSession` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getReadingSession(vars: GetReadingSessionVariables, options?: ExecuteQueryOptions): QueryPromise<GetReadingSessionData, GetReadingSessionVariables>;

interface GetReadingSessionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetReadingSessionVariables): QueryRef<GetReadingSessionData, GetReadingSessionVariables>;
}
export const getReadingSessionRef: GetReadingSessionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getReadingSession(dc: DataConnect, vars: GetReadingSessionVariables, options?: ExecuteQueryOptions): QueryPromise<GetReadingSessionData, GetReadingSessionVariables>;

interface GetReadingSessionRef {
  ...
  (dc: DataConnect, vars: GetReadingSessionVariables): QueryRef<GetReadingSessionData, GetReadingSessionVariables>;
}
export const getReadingSessionRef: GetReadingSessionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getReadingSessionRef:
```typescript
const name = getReadingSessionRef.operationName;
console.log(name);
```

### Variables
The `GetReadingSession` query requires an argument of type `GetReadingSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetReadingSessionVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetReadingSession` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetReadingSessionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetReadingSessionData {
  readingSession?: {
    pagesRead: number;
  };
}
```
### Using `GetReadingSession`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getReadingSession, GetReadingSessionVariables } from '@dataconnect/generated';

// The `GetReadingSession` query requires an argument of type `GetReadingSessionVariables`:
const getReadingSessionVars: GetReadingSessionVariables = {
  id: ..., 
};

// Call the `getReadingSession()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getReadingSession(getReadingSessionVars);
// Variables can be defined inline as well.
const { data } = await getReadingSession({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getReadingSession(dataConnect, getReadingSessionVars);

console.log(data.readingSession);

// Or, you can use the `Promise` API.
getReadingSession(getReadingSessionVars).then((response) => {
  const data = response.data;
  console.log(data.readingSession);
});
```

### Using `GetReadingSession`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getReadingSessionRef, GetReadingSessionVariables } from '@dataconnect/generated';

// The `GetReadingSession` query requires an argument of type `GetReadingSessionVariables`:
const getReadingSessionVars: GetReadingSessionVariables = {
  id: ..., 
};

// Call the `getReadingSessionRef()` function to get a reference to the query.
const ref = getReadingSessionRef(getReadingSessionVars);
// Variables can be defined inline as well.
const ref = getReadingSessionRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getReadingSessionRef(dataConnect, getReadingSessionVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.readingSession);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.readingSession);
});
```

## ListReadingSessions
You can execute the `ListReadingSessions` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listReadingSessions(options?: ExecuteQueryOptions): QueryPromise<ListReadingSessionsData, undefined>;

interface ListReadingSessionsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListReadingSessionsData, undefined>;
}
export const listReadingSessionsRef: ListReadingSessionsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listReadingSessions(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListReadingSessionsData, undefined>;

interface ListReadingSessionsRef {
  ...
  (dc: DataConnect): QueryRef<ListReadingSessionsData, undefined>;
}
export const listReadingSessionsRef: ListReadingSessionsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listReadingSessionsRef:
```typescript
const name = listReadingSessionsRef.operationName;
console.log(name);
```

### Variables
The `ListReadingSessions` query has no variables.
### Return Type
Recall that executing the `ListReadingSessions` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListReadingSessionsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListReadingSessionsData {
  readingSessions: ({
    pagesRead: number;
  })[];
}
```
### Using `ListReadingSessions`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listReadingSessions } from '@dataconnect/generated';


// Call the `listReadingSessions()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listReadingSessions();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listReadingSessions(dataConnect);

console.log(data.readingSessions);

// Or, you can use the `Promise` API.
listReadingSessions().then((response) => {
  const data = response.data;
  console.log(data.readingSessions);
});
```

### Using `ListReadingSessions`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listReadingSessionsRef } from '@dataconnect/generated';


// Call the `listReadingSessionsRef()` function to get a reference to the query.
const ref = listReadingSessionsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listReadingSessionsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.readingSessions);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.readingSessions);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUser(): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation has no variables.
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser } from '@dataconnect/generated';


// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser().then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef } from '@dataconnect/generated';


// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## UpdateUser
You can execute the `UpdateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateUser(vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUser(dc: DataConnect, vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  (dc: DataConnect, vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserRef:
```typescript
const name = updateUserRef.operationName;
console.log(name);
```

### Variables
The `UpdateUser` mutation has an optional argument of type `UpdateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserVariables {
  bio?: string | null;
}
```
### Return Type
Recall that executing the `UpdateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUser, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation has an optional argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  bio: ..., // optional
};

// Call the `updateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUser(updateUserVars);
// Variables can be defined inline as well.
const { data } = await updateUser({ bio: ..., });
// Since all variables are optional for this mutation, you can omit the `UpdateUserVariables` argument.
const { data } = await updateUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUser(dataConnect, updateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUser(updateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserRef, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation has an optional argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  bio: ..., // optional
};

// Call the `updateUserRef()` function to get a reference to the mutation.
const ref = updateUserRef(updateUserVars);
// Variables can be defined inline as well.
const ref = updateUserRef({ bio: ..., });
// Since all variables are optional for this mutation, you can omit the `UpdateUserVariables` argument.
const ref = updateUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserRef(dataConnect, updateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## DeleteUser
You can execute the `DeleteUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteUser(): MutationPromise<DeleteUserData, undefined>;

interface DeleteUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
}
export const deleteUserRef: DeleteUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface DeleteUserRef {
  ...
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
}
export const deleteUserRef: DeleteUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteUserRef:
```typescript
const name = deleteUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteUser` mutation has no variables.
### Return Type
Recall that executing the `DeleteUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteUserData {
  user_delete?: User_Key | null;
}
```
### Using `DeleteUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteUser } from '@dataconnect/generated';


// Call the `deleteUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteUser(dataConnect);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
deleteUser().then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

### Using `DeleteUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteUserRef } from '@dataconnect/generated';


// Call the `deleteUserRef()` function to get a reference to the mutation.
const ref = deleteUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

## CreateBook
You can execute the `CreateBook` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createBook(vars: CreateBookVariables): MutationPromise<CreateBookData, CreateBookVariables>;

interface CreateBookRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateBookVariables): MutationRef<CreateBookData, CreateBookVariables>;
}
export const createBookRef: CreateBookRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createBook(dc: DataConnect, vars: CreateBookVariables): MutationPromise<CreateBookData, CreateBookVariables>;

interface CreateBookRef {
  ...
  (dc: DataConnect, vars: CreateBookVariables): MutationRef<CreateBookData, CreateBookVariables>;
}
export const createBookRef: CreateBookRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createBookRef:
```typescript
const name = createBookRef.operationName;
console.log(name);
```

### Variables
The `CreateBook` mutation requires an argument of type `CreateBookVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateBookVariables {
  googleBooksId: string;
  title: string;
  authorId: UUIDString;
  coverImageUrl: string;
}
```
### Return Type
Recall that executing the `CreateBook` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateBookData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateBookData {
  book_insert: Book_Key;
}
```
### Using `CreateBook`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createBook, CreateBookVariables } from '@dataconnect/generated';

// The `CreateBook` mutation requires an argument of type `CreateBookVariables`:
const createBookVars: CreateBookVariables = {
  googleBooksId: ..., 
  title: ..., 
  authorId: ..., 
  coverImageUrl: ..., 
};

// Call the `createBook()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createBook(createBookVars);
// Variables can be defined inline as well.
const { data } = await createBook({ googleBooksId: ..., title: ..., authorId: ..., coverImageUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createBook(dataConnect, createBookVars);

console.log(data.book_insert);

// Or, you can use the `Promise` API.
createBook(createBookVars).then((response) => {
  const data = response.data;
  console.log(data.book_insert);
});
```

### Using `CreateBook`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createBookRef, CreateBookVariables } from '@dataconnect/generated';

// The `CreateBook` mutation requires an argument of type `CreateBookVariables`:
const createBookVars: CreateBookVariables = {
  googleBooksId: ..., 
  title: ..., 
  authorId: ..., 
  coverImageUrl: ..., 
};

// Call the `createBookRef()` function to get a reference to the mutation.
const ref = createBookRef(createBookVars);
// Variables can be defined inline as well.
const ref = createBookRef({ googleBooksId: ..., title: ..., authorId: ..., coverImageUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createBookRef(dataConnect, createBookVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.book_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.book_insert);
});
```

## UpdateBook
You can execute the `UpdateBook` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateBook(vars: UpdateBookVariables): MutationPromise<UpdateBookData, UpdateBookVariables>;

interface UpdateBookRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateBookVariables): MutationRef<UpdateBookData, UpdateBookVariables>;
}
export const updateBookRef: UpdateBookRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateBook(dc: DataConnect, vars: UpdateBookVariables): MutationPromise<UpdateBookData, UpdateBookVariables>;

interface UpdateBookRef {
  ...
  (dc: DataConnect, vars: UpdateBookVariables): MutationRef<UpdateBookData, UpdateBookVariables>;
}
export const updateBookRef: UpdateBookRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateBookRef:
```typescript
const name = updateBookRef.operationName;
console.log(name);
```

### Variables
The `UpdateBook` mutation requires an argument of type `UpdateBookVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateBookVariables {
  id: UUIDString;
  pageCount?: number | null;
}
```
### Return Type
Recall that executing the `UpdateBook` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateBookData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateBookData {
  book_update?: Book_Key | null;
}
```
### Using `UpdateBook`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateBook, UpdateBookVariables } from '@dataconnect/generated';

// The `UpdateBook` mutation requires an argument of type `UpdateBookVariables`:
const updateBookVars: UpdateBookVariables = {
  id: ..., 
  pageCount: ..., // optional
};

// Call the `updateBook()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateBook(updateBookVars);
// Variables can be defined inline as well.
const { data } = await updateBook({ id: ..., pageCount: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateBook(dataConnect, updateBookVars);

console.log(data.book_update);

// Or, you can use the `Promise` API.
updateBook(updateBookVars).then((response) => {
  const data = response.data;
  console.log(data.book_update);
});
```

### Using `UpdateBook`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateBookRef, UpdateBookVariables } from '@dataconnect/generated';

// The `UpdateBook` mutation requires an argument of type `UpdateBookVariables`:
const updateBookVars: UpdateBookVariables = {
  id: ..., 
  pageCount: ..., // optional
};

// Call the `updateBookRef()` function to get a reference to the mutation.
const ref = updateBookRef(updateBookVars);
// Variables can be defined inline as well.
const ref = updateBookRef({ id: ..., pageCount: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateBookRef(dataConnect, updateBookVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.book_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.book_update);
});
```

## DeleteBook
You can execute the `DeleteBook` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteBook(vars: DeleteBookVariables): MutationPromise<DeleteBookData, DeleteBookVariables>;

interface DeleteBookRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteBookVariables): MutationRef<DeleteBookData, DeleteBookVariables>;
}
export const deleteBookRef: DeleteBookRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteBook(dc: DataConnect, vars: DeleteBookVariables): MutationPromise<DeleteBookData, DeleteBookVariables>;

interface DeleteBookRef {
  ...
  (dc: DataConnect, vars: DeleteBookVariables): MutationRef<DeleteBookData, DeleteBookVariables>;
}
export const deleteBookRef: DeleteBookRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteBookRef:
```typescript
const name = deleteBookRef.operationName;
console.log(name);
```

### Variables
The `DeleteBook` mutation requires an argument of type `DeleteBookVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteBookVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteBook` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteBookData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteBookData {
  book_delete?: Book_Key | null;
}
```
### Using `DeleteBook`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteBook, DeleteBookVariables } from '@dataconnect/generated';

// The `DeleteBook` mutation requires an argument of type `DeleteBookVariables`:
const deleteBookVars: DeleteBookVariables = {
  id: ..., 
};

// Call the `deleteBook()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteBook(deleteBookVars);
// Variables can be defined inline as well.
const { data } = await deleteBook({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteBook(dataConnect, deleteBookVars);

console.log(data.book_delete);

// Or, you can use the `Promise` API.
deleteBook(deleteBookVars).then((response) => {
  const data = response.data;
  console.log(data.book_delete);
});
```

### Using `DeleteBook`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteBookRef, DeleteBookVariables } from '@dataconnect/generated';

// The `DeleteBook` mutation requires an argument of type `DeleteBookVariables`:
const deleteBookVars: DeleteBookVariables = {
  id: ..., 
};

// Call the `deleteBookRef()` function to get a reference to the mutation.
const ref = deleteBookRef(deleteBookVars);
// Variables can be defined inline as well.
const ref = deleteBookRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteBookRef(dataConnect, deleteBookVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.book_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.book_delete);
});
```

## CreateAuthor
You can execute the `CreateAuthor` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createAuthor(vars: CreateAuthorVariables): MutationPromise<CreateAuthorData, CreateAuthorVariables>;

interface CreateAuthorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAuthorVariables): MutationRef<CreateAuthorData, CreateAuthorVariables>;
}
export const createAuthorRef: CreateAuthorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAuthor(dc: DataConnect, vars: CreateAuthorVariables): MutationPromise<CreateAuthorData, CreateAuthorVariables>;

interface CreateAuthorRef {
  ...
  (dc: DataConnect, vars: CreateAuthorVariables): MutationRef<CreateAuthorData, CreateAuthorVariables>;
}
export const createAuthorRef: CreateAuthorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAuthorRef:
```typescript
const name = createAuthorRef.operationName;
console.log(name);
```

### Variables
The `CreateAuthor` mutation requires an argument of type `CreateAuthorVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAuthorVariables {
  name: string;
}
```
### Return Type
Recall that executing the `CreateAuthor` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAuthorData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAuthorData {
  author_insert: Author_Key;
}
```
### Using `CreateAuthor`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAuthor, CreateAuthorVariables } from '@dataconnect/generated';

// The `CreateAuthor` mutation requires an argument of type `CreateAuthorVariables`:
const createAuthorVars: CreateAuthorVariables = {
  name: ..., 
};

// Call the `createAuthor()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAuthor(createAuthorVars);
// Variables can be defined inline as well.
const { data } = await createAuthor({ name: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAuthor(dataConnect, createAuthorVars);

console.log(data.author_insert);

// Or, you can use the `Promise` API.
createAuthor(createAuthorVars).then((response) => {
  const data = response.data;
  console.log(data.author_insert);
});
```

### Using `CreateAuthor`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAuthorRef, CreateAuthorVariables } from '@dataconnect/generated';

// The `CreateAuthor` mutation requires an argument of type `CreateAuthorVariables`:
const createAuthorVars: CreateAuthorVariables = {
  name: ..., 
};

// Call the `createAuthorRef()` function to get a reference to the mutation.
const ref = createAuthorRef(createAuthorVars);
// Variables can be defined inline as well.
const ref = createAuthorRef({ name: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAuthorRef(dataConnect, createAuthorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.author_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.author_insert);
});
```

## UpdateAuthor
You can execute the `UpdateAuthor` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateAuthor(vars: UpdateAuthorVariables): MutationPromise<UpdateAuthorData, UpdateAuthorVariables>;

interface UpdateAuthorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAuthorVariables): MutationRef<UpdateAuthorData, UpdateAuthorVariables>;
}
export const updateAuthorRef: UpdateAuthorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateAuthor(dc: DataConnect, vars: UpdateAuthorVariables): MutationPromise<UpdateAuthorData, UpdateAuthorVariables>;

interface UpdateAuthorRef {
  ...
  (dc: DataConnect, vars: UpdateAuthorVariables): MutationRef<UpdateAuthorData, UpdateAuthorVariables>;
}
export const updateAuthorRef: UpdateAuthorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateAuthorRef:
```typescript
const name = updateAuthorRef.operationName;
console.log(name);
```

### Variables
The `UpdateAuthor` mutation requires an argument of type `UpdateAuthorVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateAuthorVariables {
  id: UUIDString;
  biography?: string | null;
}
```
### Return Type
Recall that executing the `UpdateAuthor` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateAuthorData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateAuthorData {
  author_update?: Author_Key | null;
}
```
### Using `UpdateAuthor`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateAuthor, UpdateAuthorVariables } from '@dataconnect/generated';

// The `UpdateAuthor` mutation requires an argument of type `UpdateAuthorVariables`:
const updateAuthorVars: UpdateAuthorVariables = {
  id: ..., 
  biography: ..., // optional
};

// Call the `updateAuthor()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateAuthor(updateAuthorVars);
// Variables can be defined inline as well.
const { data } = await updateAuthor({ id: ..., biography: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateAuthor(dataConnect, updateAuthorVars);

console.log(data.author_update);

// Or, you can use the `Promise` API.
updateAuthor(updateAuthorVars).then((response) => {
  const data = response.data;
  console.log(data.author_update);
});
```

### Using `UpdateAuthor`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateAuthorRef, UpdateAuthorVariables } from '@dataconnect/generated';

// The `UpdateAuthor` mutation requires an argument of type `UpdateAuthorVariables`:
const updateAuthorVars: UpdateAuthorVariables = {
  id: ..., 
  biography: ..., // optional
};

// Call the `updateAuthorRef()` function to get a reference to the mutation.
const ref = updateAuthorRef(updateAuthorVars);
// Variables can be defined inline as well.
const ref = updateAuthorRef({ id: ..., biography: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateAuthorRef(dataConnect, updateAuthorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.author_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.author_update);
});
```

## DeleteAuthor
You can execute the `DeleteAuthor` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteAuthor(vars: DeleteAuthorVariables): MutationPromise<DeleteAuthorData, DeleteAuthorVariables>;

interface DeleteAuthorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAuthorVariables): MutationRef<DeleteAuthorData, DeleteAuthorVariables>;
}
export const deleteAuthorRef: DeleteAuthorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteAuthor(dc: DataConnect, vars: DeleteAuthorVariables): MutationPromise<DeleteAuthorData, DeleteAuthorVariables>;

interface DeleteAuthorRef {
  ...
  (dc: DataConnect, vars: DeleteAuthorVariables): MutationRef<DeleteAuthorData, DeleteAuthorVariables>;
}
export const deleteAuthorRef: DeleteAuthorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteAuthorRef:
```typescript
const name = deleteAuthorRef.operationName;
console.log(name);
```

### Variables
The `DeleteAuthor` mutation requires an argument of type `DeleteAuthorVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteAuthorVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteAuthor` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteAuthorData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteAuthorData {
  author_delete?: Author_Key | null;
}
```
### Using `DeleteAuthor`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteAuthor, DeleteAuthorVariables } from '@dataconnect/generated';

// The `DeleteAuthor` mutation requires an argument of type `DeleteAuthorVariables`:
const deleteAuthorVars: DeleteAuthorVariables = {
  id: ..., 
};

// Call the `deleteAuthor()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteAuthor(deleteAuthorVars);
// Variables can be defined inline as well.
const { data } = await deleteAuthor({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteAuthor(dataConnect, deleteAuthorVars);

console.log(data.author_delete);

// Or, you can use the `Promise` API.
deleteAuthor(deleteAuthorVars).then((response) => {
  const data = response.data;
  console.log(data.author_delete);
});
```

### Using `DeleteAuthor`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteAuthorRef, DeleteAuthorVariables } from '@dataconnect/generated';

// The `DeleteAuthor` mutation requires an argument of type `DeleteAuthorVariables`:
const deleteAuthorVars: DeleteAuthorVariables = {
  id: ..., 
};

// Call the `deleteAuthorRef()` function to get a reference to the mutation.
const ref = deleteAuthorRef(deleteAuthorVars);
// Variables can be defined inline as well.
const ref = deleteAuthorRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteAuthorRef(dataConnect, deleteAuthorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.author_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.author_delete);
});
```

## CreateGenre
You can execute the `CreateGenre` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createGenre(vars: CreateGenreVariables): MutationPromise<CreateGenreData, CreateGenreVariables>;

interface CreateGenreRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGenreVariables): MutationRef<CreateGenreData, CreateGenreVariables>;
}
export const createGenreRef: CreateGenreRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createGenre(dc: DataConnect, vars: CreateGenreVariables): MutationPromise<CreateGenreData, CreateGenreVariables>;

interface CreateGenreRef {
  ...
  (dc: DataConnect, vars: CreateGenreVariables): MutationRef<CreateGenreData, CreateGenreVariables>;
}
export const createGenreRef: CreateGenreRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createGenreRef:
```typescript
const name = createGenreRef.operationName;
console.log(name);
```

### Variables
The `CreateGenre` mutation requires an argument of type `CreateGenreVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateGenreVariables {
  name: string;
}
```
### Return Type
Recall that executing the `CreateGenre` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateGenreData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateGenreData {
  genre_insert: Genre_Key;
}
```
### Using `CreateGenre`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createGenre, CreateGenreVariables } from '@dataconnect/generated';

// The `CreateGenre` mutation requires an argument of type `CreateGenreVariables`:
const createGenreVars: CreateGenreVariables = {
  name: ..., 
};

// Call the `createGenre()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createGenre(createGenreVars);
// Variables can be defined inline as well.
const { data } = await createGenre({ name: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createGenre(dataConnect, createGenreVars);

console.log(data.genre_insert);

// Or, you can use the `Promise` API.
createGenre(createGenreVars).then((response) => {
  const data = response.data;
  console.log(data.genre_insert);
});
```

### Using `CreateGenre`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createGenreRef, CreateGenreVariables } from '@dataconnect/generated';

// The `CreateGenre` mutation requires an argument of type `CreateGenreVariables`:
const createGenreVars: CreateGenreVariables = {
  name: ..., 
};

// Call the `createGenreRef()` function to get a reference to the mutation.
const ref = createGenreRef(createGenreVars);
// Variables can be defined inline as well.
const ref = createGenreRef({ name: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createGenreRef(dataConnect, createGenreVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.genre_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.genre_insert);
});
```

## UpdateGenre
You can execute the `UpdateGenre` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateGenre(vars: UpdateGenreVariables): MutationPromise<UpdateGenreData, UpdateGenreVariables>;

interface UpdateGenreRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateGenreVariables): MutationRef<UpdateGenreData, UpdateGenreVariables>;
}
export const updateGenreRef: UpdateGenreRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateGenre(dc: DataConnect, vars: UpdateGenreVariables): MutationPromise<UpdateGenreData, UpdateGenreVariables>;

interface UpdateGenreRef {
  ...
  (dc: DataConnect, vars: UpdateGenreVariables): MutationRef<UpdateGenreData, UpdateGenreVariables>;
}
export const updateGenreRef: UpdateGenreRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateGenreRef:
```typescript
const name = updateGenreRef.operationName;
console.log(name);
```

### Variables
The `UpdateGenre` mutation requires an argument of type `UpdateGenreVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateGenreVariables {
  id: UUIDString;
  description?: string | null;
}
```
### Return Type
Recall that executing the `UpdateGenre` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateGenreData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateGenreData {
  genre_update?: Genre_Key | null;
}
```
### Using `UpdateGenre`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateGenre, UpdateGenreVariables } from '@dataconnect/generated';

// The `UpdateGenre` mutation requires an argument of type `UpdateGenreVariables`:
const updateGenreVars: UpdateGenreVariables = {
  id: ..., 
  description: ..., // optional
};

// Call the `updateGenre()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateGenre(updateGenreVars);
// Variables can be defined inline as well.
const { data } = await updateGenre({ id: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateGenre(dataConnect, updateGenreVars);

console.log(data.genre_update);

// Or, you can use the `Promise` API.
updateGenre(updateGenreVars).then((response) => {
  const data = response.data;
  console.log(data.genre_update);
});
```

### Using `UpdateGenre`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateGenreRef, UpdateGenreVariables } from '@dataconnect/generated';

// The `UpdateGenre` mutation requires an argument of type `UpdateGenreVariables`:
const updateGenreVars: UpdateGenreVariables = {
  id: ..., 
  description: ..., // optional
};

// Call the `updateGenreRef()` function to get a reference to the mutation.
const ref = updateGenreRef(updateGenreVars);
// Variables can be defined inline as well.
const ref = updateGenreRef({ id: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateGenreRef(dataConnect, updateGenreVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.genre_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.genre_update);
});
```

## DeleteGenre
You can execute the `DeleteGenre` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteGenre(vars: DeleteGenreVariables): MutationPromise<DeleteGenreData, DeleteGenreVariables>;

interface DeleteGenreRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteGenreVariables): MutationRef<DeleteGenreData, DeleteGenreVariables>;
}
export const deleteGenreRef: DeleteGenreRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteGenre(dc: DataConnect, vars: DeleteGenreVariables): MutationPromise<DeleteGenreData, DeleteGenreVariables>;

interface DeleteGenreRef {
  ...
  (dc: DataConnect, vars: DeleteGenreVariables): MutationRef<DeleteGenreData, DeleteGenreVariables>;
}
export const deleteGenreRef: DeleteGenreRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteGenreRef:
```typescript
const name = deleteGenreRef.operationName;
console.log(name);
```

### Variables
The `DeleteGenre` mutation requires an argument of type `DeleteGenreVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteGenreVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteGenre` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteGenreData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteGenreData {
  genre_delete?: Genre_Key | null;
}
```
### Using `DeleteGenre`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteGenre, DeleteGenreVariables } from '@dataconnect/generated';

// The `DeleteGenre` mutation requires an argument of type `DeleteGenreVariables`:
const deleteGenreVars: DeleteGenreVariables = {
  id: ..., 
};

// Call the `deleteGenre()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteGenre(deleteGenreVars);
// Variables can be defined inline as well.
const { data } = await deleteGenre({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteGenre(dataConnect, deleteGenreVars);

console.log(data.genre_delete);

// Or, you can use the `Promise` API.
deleteGenre(deleteGenreVars).then((response) => {
  const data = response.data;
  console.log(data.genre_delete);
});
```

### Using `DeleteGenre`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteGenreRef, DeleteGenreVariables } from '@dataconnect/generated';

// The `DeleteGenre` mutation requires an argument of type `DeleteGenreVariables`:
const deleteGenreVars: DeleteGenreVariables = {
  id: ..., 
};

// Call the `deleteGenreRef()` function to get a reference to the mutation.
const ref = deleteGenreRef(deleteGenreVars);
// Variables can be defined inline as well.
const ref = deleteGenreRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteGenreRef(dataConnect, deleteGenreVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.genre_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.genre_delete);
});
```

## CreateShelfEntry
You can execute the `CreateShelfEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createShelfEntry(vars: CreateShelfEntryVariables): MutationPromise<CreateShelfEntryData, CreateShelfEntryVariables>;

interface CreateShelfEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateShelfEntryVariables): MutationRef<CreateShelfEntryData, CreateShelfEntryVariables>;
}
export const createShelfEntryRef: CreateShelfEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createShelfEntry(dc: DataConnect, vars: CreateShelfEntryVariables): MutationPromise<CreateShelfEntryData, CreateShelfEntryVariables>;

interface CreateShelfEntryRef {
  ...
  (dc: DataConnect, vars: CreateShelfEntryVariables): MutationRef<CreateShelfEntryData, CreateShelfEntryVariables>;
}
export const createShelfEntryRef: CreateShelfEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createShelfEntryRef:
```typescript
const name = createShelfEntryRef.operationName;
console.log(name);
```

### Variables
The `CreateShelfEntry` mutation requires an argument of type `CreateShelfEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateShelfEntryVariables {
  status: string;
  bookId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateShelfEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateShelfEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateShelfEntryData {
  shelfEntry_insert: ShelfEntry_Key;
}
```
### Using `CreateShelfEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createShelfEntry, CreateShelfEntryVariables } from '@dataconnect/generated';

// The `CreateShelfEntry` mutation requires an argument of type `CreateShelfEntryVariables`:
const createShelfEntryVars: CreateShelfEntryVariables = {
  status: ..., 
  bookId: ..., 
};

// Call the `createShelfEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createShelfEntry(createShelfEntryVars);
// Variables can be defined inline as well.
const { data } = await createShelfEntry({ status: ..., bookId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createShelfEntry(dataConnect, createShelfEntryVars);

console.log(data.shelfEntry_insert);

// Or, you can use the `Promise` API.
createShelfEntry(createShelfEntryVars).then((response) => {
  const data = response.data;
  console.log(data.shelfEntry_insert);
});
```

### Using `CreateShelfEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createShelfEntryRef, CreateShelfEntryVariables } from '@dataconnect/generated';

// The `CreateShelfEntry` mutation requires an argument of type `CreateShelfEntryVariables`:
const createShelfEntryVars: CreateShelfEntryVariables = {
  status: ..., 
  bookId: ..., 
};

// Call the `createShelfEntryRef()` function to get a reference to the mutation.
const ref = createShelfEntryRef(createShelfEntryVars);
// Variables can be defined inline as well.
const ref = createShelfEntryRef({ status: ..., bookId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createShelfEntryRef(dataConnect, createShelfEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.shelfEntry_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.shelfEntry_insert);
});
```

## UpdateShelfEntry
You can execute the `UpdateShelfEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateShelfEntry(vars: UpdateShelfEntryVariables): MutationPromise<UpdateShelfEntryData, UpdateShelfEntryVariables>;

interface UpdateShelfEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateShelfEntryVariables): MutationRef<UpdateShelfEntryData, UpdateShelfEntryVariables>;
}
export const updateShelfEntryRef: UpdateShelfEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateShelfEntry(dc: DataConnect, vars: UpdateShelfEntryVariables): MutationPromise<UpdateShelfEntryData, UpdateShelfEntryVariables>;

interface UpdateShelfEntryRef {
  ...
  (dc: DataConnect, vars: UpdateShelfEntryVariables): MutationRef<UpdateShelfEntryData, UpdateShelfEntryVariables>;
}
export const updateShelfEntryRef: UpdateShelfEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateShelfEntryRef:
```typescript
const name = updateShelfEntryRef.operationName;
console.log(name);
```

### Variables
The `UpdateShelfEntry` mutation requires an argument of type `UpdateShelfEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateShelfEntryVariables {
  id: UUIDString;
  progressPercentage?: number | null;
}
```
### Return Type
Recall that executing the `UpdateShelfEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateShelfEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateShelfEntryData {
  shelfEntry_update?: ShelfEntry_Key | null;
}
```
### Using `UpdateShelfEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateShelfEntry, UpdateShelfEntryVariables } from '@dataconnect/generated';

// The `UpdateShelfEntry` mutation requires an argument of type `UpdateShelfEntryVariables`:
const updateShelfEntryVars: UpdateShelfEntryVariables = {
  id: ..., 
  progressPercentage: ..., // optional
};

// Call the `updateShelfEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateShelfEntry(updateShelfEntryVars);
// Variables can be defined inline as well.
const { data } = await updateShelfEntry({ id: ..., progressPercentage: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateShelfEntry(dataConnect, updateShelfEntryVars);

console.log(data.shelfEntry_update);

// Or, you can use the `Promise` API.
updateShelfEntry(updateShelfEntryVars).then((response) => {
  const data = response.data;
  console.log(data.shelfEntry_update);
});
```

### Using `UpdateShelfEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateShelfEntryRef, UpdateShelfEntryVariables } from '@dataconnect/generated';

// The `UpdateShelfEntry` mutation requires an argument of type `UpdateShelfEntryVariables`:
const updateShelfEntryVars: UpdateShelfEntryVariables = {
  id: ..., 
  progressPercentage: ..., // optional
};

// Call the `updateShelfEntryRef()` function to get a reference to the mutation.
const ref = updateShelfEntryRef(updateShelfEntryVars);
// Variables can be defined inline as well.
const ref = updateShelfEntryRef({ id: ..., progressPercentage: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateShelfEntryRef(dataConnect, updateShelfEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.shelfEntry_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.shelfEntry_update);
});
```

## DeleteShelfEntry
You can execute the `DeleteShelfEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteShelfEntry(vars: DeleteShelfEntryVariables): MutationPromise<DeleteShelfEntryData, DeleteShelfEntryVariables>;

interface DeleteShelfEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteShelfEntryVariables): MutationRef<DeleteShelfEntryData, DeleteShelfEntryVariables>;
}
export const deleteShelfEntryRef: DeleteShelfEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteShelfEntry(dc: DataConnect, vars: DeleteShelfEntryVariables): MutationPromise<DeleteShelfEntryData, DeleteShelfEntryVariables>;

interface DeleteShelfEntryRef {
  ...
  (dc: DataConnect, vars: DeleteShelfEntryVariables): MutationRef<DeleteShelfEntryData, DeleteShelfEntryVariables>;
}
export const deleteShelfEntryRef: DeleteShelfEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteShelfEntryRef:
```typescript
const name = deleteShelfEntryRef.operationName;
console.log(name);
```

### Variables
The `DeleteShelfEntry` mutation requires an argument of type `DeleteShelfEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteShelfEntryVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteShelfEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteShelfEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteShelfEntryData {
  shelfEntry_delete?: ShelfEntry_Key | null;
}
```
### Using `DeleteShelfEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteShelfEntry, DeleteShelfEntryVariables } from '@dataconnect/generated';

// The `DeleteShelfEntry` mutation requires an argument of type `DeleteShelfEntryVariables`:
const deleteShelfEntryVars: DeleteShelfEntryVariables = {
  id: ..., 
};

// Call the `deleteShelfEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteShelfEntry(deleteShelfEntryVars);
// Variables can be defined inline as well.
const { data } = await deleteShelfEntry({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteShelfEntry(dataConnect, deleteShelfEntryVars);

console.log(data.shelfEntry_delete);

// Or, you can use the `Promise` API.
deleteShelfEntry(deleteShelfEntryVars).then((response) => {
  const data = response.data;
  console.log(data.shelfEntry_delete);
});
```

### Using `DeleteShelfEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteShelfEntryRef, DeleteShelfEntryVariables } from '@dataconnect/generated';

// The `DeleteShelfEntry` mutation requires an argument of type `DeleteShelfEntryVariables`:
const deleteShelfEntryVars: DeleteShelfEntryVariables = {
  id: ..., 
};

// Call the `deleteShelfEntryRef()` function to get a reference to the mutation.
const ref = deleteShelfEntryRef(deleteShelfEntryVars);
// Variables can be defined inline as well.
const ref = deleteShelfEntryRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteShelfEntryRef(dataConnect, deleteShelfEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.shelfEntry_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.shelfEntry_delete);
});
```

## CreateReadingSession
You can execute the `CreateReadingSession` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createReadingSession(vars: CreateReadingSessionVariables): MutationPromise<CreateReadingSessionData, CreateReadingSessionVariables>;

interface CreateReadingSessionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateReadingSessionVariables): MutationRef<CreateReadingSessionData, CreateReadingSessionVariables>;
}
export const createReadingSessionRef: CreateReadingSessionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createReadingSession(dc: DataConnect, vars: CreateReadingSessionVariables): MutationPromise<CreateReadingSessionData, CreateReadingSessionVariables>;

interface CreateReadingSessionRef {
  ...
  (dc: DataConnect, vars: CreateReadingSessionVariables): MutationRef<CreateReadingSessionData, CreateReadingSessionVariables>;
}
export const createReadingSessionRef: CreateReadingSessionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createReadingSessionRef:
```typescript
const name = createReadingSessionRef.operationName;
console.log(name);
```

### Variables
The `CreateReadingSession` mutation requires an argument of type `CreateReadingSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateReadingSessionVariables {
  shelfEntryId: UUIDString;
  pagesRead: number;
}
```
### Return Type
Recall that executing the `CreateReadingSession` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateReadingSessionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateReadingSessionData {
  readingSession_insert: ReadingSession_Key;
}
```
### Using `CreateReadingSession`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createReadingSession, CreateReadingSessionVariables } from '@dataconnect/generated';

// The `CreateReadingSession` mutation requires an argument of type `CreateReadingSessionVariables`:
const createReadingSessionVars: CreateReadingSessionVariables = {
  shelfEntryId: ..., 
  pagesRead: ..., 
};

// Call the `createReadingSession()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createReadingSession(createReadingSessionVars);
// Variables can be defined inline as well.
const { data } = await createReadingSession({ shelfEntryId: ..., pagesRead: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createReadingSession(dataConnect, createReadingSessionVars);

console.log(data.readingSession_insert);

// Or, you can use the `Promise` API.
createReadingSession(createReadingSessionVars).then((response) => {
  const data = response.data;
  console.log(data.readingSession_insert);
});
```

### Using `CreateReadingSession`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createReadingSessionRef, CreateReadingSessionVariables } from '@dataconnect/generated';

// The `CreateReadingSession` mutation requires an argument of type `CreateReadingSessionVariables`:
const createReadingSessionVars: CreateReadingSessionVariables = {
  shelfEntryId: ..., 
  pagesRead: ..., 
};

// Call the `createReadingSessionRef()` function to get a reference to the mutation.
const ref = createReadingSessionRef(createReadingSessionVars);
// Variables can be defined inline as well.
const ref = createReadingSessionRef({ shelfEntryId: ..., pagesRead: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createReadingSessionRef(dataConnect, createReadingSessionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.readingSession_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.readingSession_insert);
});
```

## UpdateReadingSession
You can execute the `UpdateReadingSession` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateReadingSession(vars: UpdateReadingSessionVariables): MutationPromise<UpdateReadingSessionData, UpdateReadingSessionVariables>;

interface UpdateReadingSessionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateReadingSessionVariables): MutationRef<UpdateReadingSessionData, UpdateReadingSessionVariables>;
}
export const updateReadingSessionRef: UpdateReadingSessionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateReadingSession(dc: DataConnect, vars: UpdateReadingSessionVariables): MutationPromise<UpdateReadingSessionData, UpdateReadingSessionVariables>;

interface UpdateReadingSessionRef {
  ...
  (dc: DataConnect, vars: UpdateReadingSessionVariables): MutationRef<UpdateReadingSessionData, UpdateReadingSessionVariables>;
}
export const updateReadingSessionRef: UpdateReadingSessionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateReadingSessionRef:
```typescript
const name = updateReadingSessionRef.operationName;
console.log(name);
```

### Variables
The `UpdateReadingSession` mutation requires an argument of type `UpdateReadingSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateReadingSessionVariables {
  id: UUIDString;
  pagesRead: number;
}
```
### Return Type
Recall that executing the `UpdateReadingSession` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateReadingSessionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateReadingSessionData {
  readingSession_update?: ReadingSession_Key | null;
}
```
### Using `UpdateReadingSession`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateReadingSession, UpdateReadingSessionVariables } from '@dataconnect/generated';

// The `UpdateReadingSession` mutation requires an argument of type `UpdateReadingSessionVariables`:
const updateReadingSessionVars: UpdateReadingSessionVariables = {
  id: ..., 
  pagesRead: ..., 
};

// Call the `updateReadingSession()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateReadingSession(updateReadingSessionVars);
// Variables can be defined inline as well.
const { data } = await updateReadingSession({ id: ..., pagesRead: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateReadingSession(dataConnect, updateReadingSessionVars);

console.log(data.readingSession_update);

// Or, you can use the `Promise` API.
updateReadingSession(updateReadingSessionVars).then((response) => {
  const data = response.data;
  console.log(data.readingSession_update);
});
```

### Using `UpdateReadingSession`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateReadingSessionRef, UpdateReadingSessionVariables } from '@dataconnect/generated';

// The `UpdateReadingSession` mutation requires an argument of type `UpdateReadingSessionVariables`:
const updateReadingSessionVars: UpdateReadingSessionVariables = {
  id: ..., 
  pagesRead: ..., 
};

// Call the `updateReadingSessionRef()` function to get a reference to the mutation.
const ref = updateReadingSessionRef(updateReadingSessionVars);
// Variables can be defined inline as well.
const ref = updateReadingSessionRef({ id: ..., pagesRead: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateReadingSessionRef(dataConnect, updateReadingSessionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.readingSession_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.readingSession_update);
});
```

## DeleteReadingSession
You can execute the `DeleteReadingSession` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteReadingSession(vars: DeleteReadingSessionVariables): MutationPromise<DeleteReadingSessionData, DeleteReadingSessionVariables>;

interface DeleteReadingSessionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteReadingSessionVariables): MutationRef<DeleteReadingSessionData, DeleteReadingSessionVariables>;
}
export const deleteReadingSessionRef: DeleteReadingSessionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteReadingSession(dc: DataConnect, vars: DeleteReadingSessionVariables): MutationPromise<DeleteReadingSessionData, DeleteReadingSessionVariables>;

interface DeleteReadingSessionRef {
  ...
  (dc: DataConnect, vars: DeleteReadingSessionVariables): MutationRef<DeleteReadingSessionData, DeleteReadingSessionVariables>;
}
export const deleteReadingSessionRef: DeleteReadingSessionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteReadingSessionRef:
```typescript
const name = deleteReadingSessionRef.operationName;
console.log(name);
```

### Variables
The `DeleteReadingSession` mutation requires an argument of type `DeleteReadingSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteReadingSessionVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteReadingSession` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteReadingSessionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteReadingSessionData {
  readingSession_delete?: ReadingSession_Key | null;
}
```
### Using `DeleteReadingSession`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteReadingSession, DeleteReadingSessionVariables } from '@dataconnect/generated';

// The `DeleteReadingSession` mutation requires an argument of type `DeleteReadingSessionVariables`:
const deleteReadingSessionVars: DeleteReadingSessionVariables = {
  id: ..., 
};

// Call the `deleteReadingSession()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteReadingSession(deleteReadingSessionVars);
// Variables can be defined inline as well.
const { data } = await deleteReadingSession({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteReadingSession(dataConnect, deleteReadingSessionVars);

console.log(data.readingSession_delete);

// Or, you can use the `Promise` API.
deleteReadingSession(deleteReadingSessionVars).then((response) => {
  const data = response.data;
  console.log(data.readingSession_delete);
});
```

### Using `DeleteReadingSession`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteReadingSessionRef, DeleteReadingSessionVariables } from '@dataconnect/generated';

// The `DeleteReadingSession` mutation requires an argument of type `DeleteReadingSessionVariables`:
const deleteReadingSessionVars: DeleteReadingSessionVariables = {
  id: ..., 
};

// Call the `deleteReadingSessionRef()` function to get a reference to the mutation.
const ref = deleteReadingSessionRef(deleteReadingSessionVars);
// Variables can be defined inline as well.
const ref = deleteReadingSessionRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteReadingSessionRef(dataConnect, deleteReadingSessionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.readingSession_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.readingSession_delete);
});
```

