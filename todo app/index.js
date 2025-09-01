let textInput = document.querySelector(".textInput");
let addButton = document.querySelector(".addButton");
let todoContainer = document.querySelector(".todoContainer");
// let deleteButton= document.querySelector('.deleteButton')

let data;

let inputValue;

async function fetchData() {
  let response = await fetch(
    "https://68b4a7a945c901678770e010.mockapi.io/api/v1/users"
  );

  data = await response.json();

  if (data) {
    todoContainer.innerHTML = "";
  }

  data.forEach((obj) => {
    let div = document.createElement("div");

    div.className = "todo";

    div.innerHTML = `
 
 
      <p class="paragraphText">${obj.name}</p>
         <input class="editInput" value="${obj.name}" type="text" placeholder="Enter your note" />

         
      
        <button class="editButton">Edit</button>
        <button class="saveButton">save</button>
        <button class="deleteButton">delete</button>

        
        
`;

    let deleteButton = div.querySelector(".deleteButton");
    let editInput = div.querySelector(".editInput");
    let paragraphText = div.querySelector(".paragraphText");

    deleteButton.addEventListener("click", () => {
      deleteTodo(obj.id);
      //  console.log(obj.id);
    });

    let saveButton = div.querySelector(".saveButton");
    saveButton.style.display = "none";

    let editButton = div.querySelector(".editButton");
    editButton.addEventListener("click", () => {
      editButton.style.display = "none";
      saveButton.style.display = "inline";
      paragraphText.style.display = "none";

      editInput.style.display = "inline";
    });

    saveButton.addEventListener("click", async () => {
      let editValue = editInput.value;

      await updateData(obj.id, editValue);
      editButton.style.display = "inline";
      saveButton.style.display = "none";
      editInput.style.display = "none";
      paragraphText.style.display = "inline";
    });

    todoContainer.append(div);
  });
}

addButton.addEventListener("click", postData);

async function postData() {
  inputValue = textInput.value;

  console.log(inputValue);

  let objData = {
    name: inputValue.trim(),
  };

  let response = await fetch(
    "https://68b4a7a945c901678770e010.mockapi.io/api/v1/users",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(objData),
    }
  );

  console.log(response);

  if (response.status === 201) {
    fetchData();
  }
}

async function deleteTodo(id) {
  response = await fetch(
    `https://68b4a7a945c901678770e010.mockapi.io/api/v1/users/${id}`,

    {
      method: "DELETE",
    }
  );

  fetchData();

  console.log(id);
}

async function updateData(id, value) {
  let objData = {
    name: value.trim(),
  };

  let response = await fetch(
    `https://68b4a7a945c901678770e010.mockapi.io/api/v1/users/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(objData),
    }
  );

  console.log(response);

  if (response.status === 200) {
    fetchData();
  }
}

fetchData();
