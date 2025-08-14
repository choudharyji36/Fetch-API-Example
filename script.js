const userContainer = document.getElementById('userContainer');
const reloadBtn = document.getElementById('reloadBtn');

// Fetch data function
function fetchData() {
  userContainer.innerHTML = "<p>Loading...</p>";

  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(users => {
      userContainer.innerHTML = "";
      users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.classList.add('user-card');

        userCard.innerHTML = `
          <h2>${user.name}</h2>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
        `;
        userContainer.appendChild(userCard);
      });
    })
    .catch(error => {
      userContainer.innerHTML = `<p style="color:red;">Error fetching data: ${error.message}</p>`;
    });
}

// Event listener for reload button
reloadBtn.addEventListener('click', fetchData);

// Fetch data on page load
fetchData();
