fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(users => {
        let getData = document.getElementById("usertable");
        getData.innerHTML = users.map(user =>`<tr>
      <th scope="row">${user.id}</th>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.website}</td>
      <td>
      <button class="btn btn-primary">Edit</button>
      <button class="btn btn-danger">Delete</button>
      </td>
    </tr>
         `).join(" ")
        });
