/*
Write an async function called findDog() that:
Gets the dog ID from the input field.
Validates that an ID is entered (show an error if it is blank).
Uses fetch() to call the API: https://dog-vidi.vercel.app/dogs/{id}
If the response is successful, displays the dog's name, breed, and age in the #dogInfo div using template literals.
If the response is not ok (invalid ID), displays "Dog not found!".
Use try...catch to handle errors and show "Dog not found!" if the API call fails.
Style the dog's age dynamically:
Age ≤ 3 → text color should be green
Age > 3 → text color should be blue
Use an inline onclick attribute on the button in index.html instead of addEventListener to call findDog().
*/

async function findDog() {
  const id = document.getElementById('dogId').value.trim();
  const dogInfoDiv = document.getElementById('dogInfo');

  if (id === '') {
    dogInfoDiv.innerHTML = '⚠️ Please enter a Dog ID!';
    return;
  }

  try {
    const response = await fetch(`https://dog-vidi.vercel.app/dogs/${id}`);
    if (!response.ok) throw new Error('Dog not found');

    const dog = await response.json();
    dogInfoDiv.innerHTML = `
      <div>
        <strong>Name:</strong> ${dog.name} <br>
        <strong>Breed:</strong> ${dog.breed} <br>
        <strong>Age:</strong> ${dog.age} year(s)
      </div>
    `;
  } catch (err) {
    dogInfoDiv.innerHTML = '❌ Dog not found!';
  }
}

