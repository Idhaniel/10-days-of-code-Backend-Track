# Notes API
## 10 Days of Code 
### Backend Track
#### Day 1

A simple Notes API built with Node.js and Express that supports full CRUD operations, validation, pagination, filtering, and sorting.

## Features
- Create, Read (list + single), Update, Delete notes
- Input validation (title required, body length ≥ 5)
- Strict HTTP status codes (201, 200, 404, 422, 500)
- In-memory storage
- Pagination, filtering (`?q=keyword`), sorting (`?sort=title`)

## How to setup

1. Clone this repo.
    ```bash
   git clone https://github.com/Idhaniel/10-days-of-code/Backend-Track/NotesAPI.git
   cd backend-track
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the server:
    ```bash
    npm start
    ```

## Endpoints

### POST /notes

Create a new note.

#### Request Body

```json
{
  "title": "Shopping List",
  "body": "Buy milk and bread"
}
```

#### Response

```json
{
  "id": 1,
  "title": "Shopping List",
  "body": "Buy milk and bread"
}
```
![Create Note](./screenshots/create-note.png)
---

### GET /notes

Retrieve all notes.

#### Query Parameters

| Parameter | Description |
|---|---|
| `page` | Page number |
| `limit` | Number of notes per page |
| `sort` | Sort by `id` or `title` |
| `q` | Search notes by keyword |

#### Example

```http
GET /notes?page=1&limit=5&sort=title&q=test
```

#### Response

```json
{
  "page": 1,
  "limit": 5,
  "total": 1,
  "data": [
    {
      "id": 1,
      "title": "Test",
      "body": "Testing notes API"
    }
  ]
}
```
![Get Notes](./screenshots/get-notes.png)
---



## PATCH /notes/:id

Update an existing note.

### Request Body

```json
{
  "title": "Updated Title"
}
```

### Response

```json
{
  "id": 1,
  "title": "Updated Title",
  "body": "Buy milk and bread"
}
```
![Update Note](./screenshots/patch-note.png)

---

## DELETE /notes/:id

Delete a note.

### Response

```json
{
  "message": "Note deleted",
  "note": {
    "id": 1,
    "title": "Shopping List",
    "body": "Buy milk and bread"
  }
}
```
![Delete Note](./screenshots/delete-note.png)
