// import React, { useState, useEffect } from "react";

// const Body = () => {
//   const [users, setUsers] = useState();
//   const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const response = await fetch(
//           "https://jsonplaceholder.typicode.com/users"
//         );
//         const data = await response.json();
//         setUsers(data);
//       } catch (error) {
//         console.log("Error fetching users:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchUsers();
//   }, []);
//   if (loading) return <p>loading.....</p>;
//   return (
//     <div>
//       <h2>User List</h2>
//       <ul>
//         {users.map((user) => (
//           <li key={user.id}>
//             {user.name} -- {user.website} -- {user.email}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default                                                                                                                                                                                 Body;

// import React, { useState, useEffect } from "react";

// const Body = () => {
//   const [users, setUser] = useState();
//   const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const responce = await fetch(
//           "https://jsonplaceholder.typicode.com/users"
//         );
//         const data = await responce.json();
//         setUser(data);
//       } catch (error) {
//         console.log("Error fetching users:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchUsers();
//   }, []);
//   if (loading) return <p>loading.....</p>;
//   return (
//     <div>
//       <h2>User List</h2>{" "}
//       <ul>
//         {users.map((user) => (
//           <li key={user.id}>
//             {user.name} -- {user.website} -- {user.email}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Body;

// import React, { useState, useEffect } from "react";

// export default function Dashboard() {
//   // 1. Boolean (toggle / loading state)
//   const [isVisible, setIsVisible] = useState(true);

//   // 2. Number (counter / progress)
//   const [count, setCount] = useState(0);

//   // 3. Null (data not yet loaded)
//   const [user, setUser] = useState(null);

//   // 4. Array (list of items)
//   const [tasks, setTasks] = useState([]);

//   // 5. Object (structured data, e.g., form)
//   const [form, setForm] = useState({ name: "", email: "" });

//   // Fake API fetch (for user + tasks)
//   useEffect(() => {
//     setTimeout(() => {
//       setUser({ id: 1, name: "Murthy", role: "Developer" });
//       setTasks([
//         { id: 1, title: "Learn React" },
//         { id: 2, title: "Practice useState" },
//       ]);
//     }, 1000);
//   }, []);

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h2>Mini Dashboard</h2>

//       {/* 1. Boolean */}
//       <section>
//         <h3>Visibility Toggle (Boolean)</h3>
//         <button onClick={() => setIsVisible(!isVisible)}>
//           {isVisible ? "Hide" : "Show"} Message
//         </button>
//         {isVisible && <p>👋 Hello! I am visible.</p>}
//       </section>

//       {/* 2. Number */}
//       <section>
//         <h3>Counter (Number)</h3>
//         <p>Count: {count}</p>
//         <button onClick={() => setCount(count + 1)}>Increment</button>
//         <button onClick={() => setCount(count - 1)}>Decrement</button>
//       </section>

//       {/* 3. Null */}
//       <section>
//         <h3>User Info (Null → Object)</h3>
//         {user ? (
//           <p>
//             {user.name} — {user.role}
//           </p>
//         ) : (
//           <p>Loading user...</p>
//         )}
//       </section>

//       {/* 4. Array */}
//       <section>
//         <h3>Tasks List (Array)</h3>
//         {tasks.length === 0 ? (
//           <p>Loading tasks...</p>
//         ) : (
//           <ul>
//             {tasks.map((task) => (
//               <li key={task.id}>{task.title}</li>
//             ))}
//           </ul>
//         )}
//       </section>

//       {/* 5. Object */}
//       <section>
//         <h3>Form Data (Object)</h3>
//         <input
//           className="m-2 caret-amber-200  "
//           type="text"
//           placeholder="Name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//         />
//         <p>
//           Preview: {form.name} - {form.email}
//         </p>
//       </section>
//     </div>
//   );
// }

// import React, { useState, useEffect, use } from "react";

// const UsersList = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const accestToken = async () => {
//       try {
//         const responce = await fetch(
//           "https://jsonplaceholder.typicode.com/users"
//         );
//         if (!responce.ok) throw new Error("failed to access");
//         const data = await responce.json();
//         setUsers(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     accestToken();
//   }, []);

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

//   return (
//     <div>
//       <h2>Users List</h2>
//       <ul>
//         {users.map((u) => (
//           <li key={u.id}>
//             {u.name} --- {u.email}- -- {u.website} --- {u.phone} ---
//             {u.address.city}--jj
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default UsersList;

// useEffect(() => {
//   const getAccessToken = () => {

//     try {
//       const data = async () => {
//       const responce = await fetch("");
//       if (!responce.ok) throw new Error("faild to access");
//       const datas = await responce.json();
//       setUsers(datas);
//     } catch (error)
//     {
//       setError(error.message);

//     } finally {
//       setLoading(false);
//       }
//   };
// };
// getAccessToken();
// },[]);

// import React from "react";
// import { useQuery } from "@tanstack/react-query";

// const fetchUsers = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users");
//   if (!response.ok) throw new Error("Failed to access");
//   return response.json();
// };

// const UsersList = () => {
//   // ✅ useQuery handles loading, error, and data automatically
//   const {
//     data: users,
//     isLoading,
//     error,
//   } = useQuery({
//     queryKey: ["users"], // unique key for caching
//     queryFn: fetchUsers, // function that returns the data
//   });

//   if (isLoading) return <p>Loading...</p>;
//   if (error) return <p style={{ color: "red" }}>Error: {error.message}</p>;

//   return (
//     <div>
//       <h2>Users List</h2>
//       <ul>
//         {users.map((u) => (
//           <li key={u.id}>
//             {u.name} --- {u.email} --- {u.website} --- {u.phone} ---{" "}
//             {u.address.city} --jj
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default UsersList;
