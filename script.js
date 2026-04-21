const API_URL = "https://jsonplaceholder.typicode.com/comments";
async function getComments() {
    const response = await fetch(API_URL);
    const data = await response.json();
    displayComments(data.slice(0, 5));
  }

  function displayComments(comments) {
    const container = document.getElementById("commentsContainer");
    container.innerHTML = "";
  
    comments.forEach(comment => {
      const div = document.createElement("div");
      div.classList.add("comment");
      div.id ="comment-" + comment.id;
  
      div.innerHTML = `
        <h3>${comment.name}</h3>
        <p class="body">${comment.body}</p>
        <p><strong>${comment.email}</strong></p>
        <button onclick="deleteComment(${comment.id})">delete</button>
        <button onclick="editComment(${comment.id})">update</button>
     ` ;
  
      container.appendChild(div);
    });
  }

  async function createComment(name, body) {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ name, body }),
      headers: {
        "Content-Type": "application/json"
      }
    });
  
    const data = await response.json();
  
    const div = document.createElement("div");
    div.classList.add("comment");
    div.id = "comment-" + data.id;
  
    div.innerHTML = `
      <h3>${name}</h3>
      <p class="body">${body}</p>
      <button onclick="deleteComment(${data.id})">delete</button>
      <button onclick="editComment(${data.id})">update</button>
    `;
  
    document.getElementById("commentsContainer").appendChild(div);
  }
  document.getElementById("addBtn").addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const body = document.getElementById("body").value;
  
    createComment(name, body);
  });

  async function deleteComment(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
      
    });
  
    const element = document.getElementById("comment-" + id);
    if(element){
      element.remove();
    }
  }


  async function editComment(id) {
    const element = document.getElementById("comment-" + id);
    if (!element) return;
    const p = element.querySelector(".body");
    const newText = prompt("update the comment", p.textContent);
  
    if (!newText) return;
  
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      body: JSON.stringify({ body: newText }),
      headers: {
        "Content-Type": "application/json"
      }
    });
    
    
     
      p.textContent = newText;

    

  }
  getComments()