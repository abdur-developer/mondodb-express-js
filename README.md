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

#import
```js
app.get("/import", async (req, res) => {
  try {

      const collection_category = db.collection("model_cat");
      // External API
      // const response = await axios.get(
      //     "http://localhost/job_exam_app/v20/api/category.php"
      // );

      const response = await axios.get(
          "http://localhost/job_exam_app/v20/slider.json"
      );

      let data = response.data;

      // data = await Promise.all(
      //     data.map(async (user) => {
      //         const result = await collection_category.findOne({
      //             slag: user.category_id
      //         });

      //         if (result) {
      //             user.category_id = result._id;
      //         }

      //         return user;
      //     })
      // );


      const collection = db.collection("slider");
      // const result = await User.insertMany(users);
      // const result = await collection.insertMany(data);

      // res.json(result);
      res.json(data);

  } catch (error) {

      console.error(error);

      res.status(500).json({
          success: false,
          message: "Import failed",
          error: error.message
      });
  }
});
```
