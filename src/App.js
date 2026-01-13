import React, { useState, useEffect } from 'react';
import { Button, EditableText, InputGroup } from "@blueprintjs/core";
import "@blueprintjs/core/lib/css/blueprint.css";
import './App.css';
import axios from 'axios';

function App() {
  const [users, setUsers] = useState([]);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newWebsite, setNewWebsite] = useState("");

  useEffect(() => {
    axios('https://jsonplaceholder.typicode.com/users')
      .then((response) => setUsers(response.data));
  }, []);

  // Handle input changes for editable fields
  function onchangeHandler(id, key, value) {
    setUsers((users) =>
      users.map((user) =>
        user.id === id ? { ...user, [key]: value } : user
      )
    );
  }

  // Update user
  function updateUser(id) {
    const user = users.find((user) => user.id === id);
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(user),
      headers: { "Content-Type": "application/json;charset=UTF-8" }
    })
      .then((response) => response.json())
      .then(() => {
        alert(`User ${user.name} updated successfully!`);
      });
  }

  // Delete user
  function deleteUser(id) {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setUsers((users) => users.filter((user) => user.id !== id));
        alert(`User with ID ${id} has been deleted.`);
      });
  }

  // Add new user
  function addUser() {
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();

    if (name && email && website) {
      fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        body: JSON.stringify({ name, email, website }),
        headers: { "Content-Type": "application/json;charset=UTF-8" }
      })
        .then((response) => response.json())
        .then(data => {
          setUsers([...users, { ...data, id: users.length + 1 }]);
          setNewName(""); setNewEmail(""); setNewWebsite("");
        });
    } else {
      alert("Please fill out all fields");
    }
  }

  return (
    <div className="App">
      <table className="form">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Website</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>

              <td>
                <EditableText
                  onChange={(value) => onchangeHandler(user.id, 'email', value)}
                  value={user.email}
                />
              </td>

              <td>
                <EditableText
                  onChange={(value) => onchangeHandler(user.id, 'website', value)}
                  value={user.website}
                />
              </td>

              <td>
                <Button intent="primary" onClick={() => updateUser(user.id)}>Update</Button> 
                <Button intent="danger" onClick={() => deleteUser(user.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td></td>
            <td>
              <InputGroup
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Enter Name..."
              />
            </td>

            <td>
              <InputGroup
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Enter Email..."
              />
            </td>

            <td>
              <InputGroup
                value={newWebsite}
                onChange={(e) => setNewWebsite(e.target.value)}
                placeholder="Enter Website..."
              />
            </td>

            <td>
              <Button intent="success" onClick={addUser} text="Add User" />
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default App;
