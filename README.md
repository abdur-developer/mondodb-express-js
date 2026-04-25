# FrontEnd Code

```jsx
import { useEffect } from 'react';
import './App.css'


const BASE_URL = "http://localhost:3000/items";

// CREATE
async function createItem() {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      item: "pen",
      qty: 10
    })
  });

  const data = await res.json();
  console.log("Created:", data);
  return data.insertedId; // return ID for next steps
}

// READ ALL
async function getAllItems() {
  const res = await fetch(BASE_URL);
  const data = await res.json();

  console.log("All items:", data);
}

// READ ONE
async function getOneItem(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  const data = await res.json();

  console.log("Single item:", data);
}

// UPDATE
async function updateItem(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      qty: 999
    })
  });

  const data = await res.json();
  console.log("Updated:", data);
}

// DELETE
async function deleteItem(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });

  const data = await res.json();
  console.log("Deleted:", data);
}

// ▶️ RUN ALL TOGETHER
async function runAll() {
  try {
    const id = await createItem(); // 1. create
    await getAllItems();           // 2. read all
    await getOneItem(id);          // 3. read one
    await updateItem(id);          // 4. update
    await getOneItem(id);          // check update
    await deleteItem(id);          // 5. delete
    await getAllItems();           // final check
  } catch (err) {
    console.error(err);
  }
}


function App() {

  useEffect(() => {
    runAll();
  }, []);

  return (
    <>
    </>
  )
}

export default App

```