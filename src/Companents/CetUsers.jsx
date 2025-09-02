import axios from "axios";
import React, { useEffect, useState } from "react";

// get
// post
// put
// delete

export const GetUsers = () => {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    getDatas();
  }, []);

  const getDatas = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    setData(response.data);
  };
  console.log(data);

  async function deleteHandler(id) {
    await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
    setData(data.filter((el) => el.id !== id));
  }

  function nameHandle(e) {
    setName(e.target.value);
  }

  async function addHandle() {
    if (!name) return;
    const newUser = {
      id: Math.random(),
      name: name,
    };

    await axios.post("https://jsonplaceholder.typicode.com/users", {
      newUser,
    });

    setData([...data, newUser]);
    setName("");
  }
  return (
    <div>
      <input type="text" value={name} onChange={nameHandle} />
      <button onClick={addHandle}>add</button>
      {data.map((el) => (
        <div key={el.id}>
          {el.name} -- {el.email}{" "}
          <button onClick={() => deleteHandler(el.id)}>delete</button>
        </div>
      ))}
    </div>
  );
};
