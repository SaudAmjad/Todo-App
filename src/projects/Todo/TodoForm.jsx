// //     import { useState } from "react";
    
// //     export const TodoForm = ({onAddTodo}) => {

// //     const [inputValue, setInputValue] = useState({});
// //          const handleInputChange = (value) => {
// //         setInputValue({id:value, content:value, checked:false});
// //     };


// //     const handleFormSubmit = (event) => {
// //         event.preventDefault();
// //         onAddTodo(inputValue)
// //         setInputValue({id:"", content:"", checked:false});
// //     }

// //     return (
// //         <section className="form">
// //             <form onSubmit={handleFormSubmit}>
// //                 <div>
// //                     <input 
// //                     type="text" 
// //                     className="todo-input" 
// //                     autoComplete="off"
// //                     value={inputValue.content}
// //                     onChange={(event) => handleInputChange(event.target.value)} />
// //                 </div>
// //                 <div>
// //                     <button type="submit" className="todo-btn" > Add Task</button>
// //                 </div>
// //             </form>
// //         </section>
// //     );
// // };


// import { useState } from "react";

// export const TodoForm = ({ onAddTodo }) => {
//   const [inputValue, setInputValue] = useState({ id: "", content: "", checked: false });

//   const handleInputChange = (value) => {
//     setInputValue({ id: value, content: value, checked: false });
//   };

//   const handleFormSubmit = (event) => {
//     event.preventDefault();
//     if (!inputValue.content.trim()) return; // Simple check to prevent empty todos
//     onAddTodo(inputValue);
//     setInputValue({ id: "", content: "", checked: false });
//   };

//   // --- Styled Components Logic ---
//   const styles = {
//     section: {
//       display: "flex",
//       justifyContent: "center",
//       padding: "20px",
//       fontFamily: "'Inter', sans-serif",
//     },
//     form: {
//       display: "flex",
//       gap: "10px",
//       backgroundColor: "#ffffff",
//       padding: "12px",
//       borderRadius: "12px",
//       boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
//       border: "1px solid #eaeaea",
//       width: "100%",
//       maxWidth: "450px",
//     },
//     inputWrapper: {
//       flex: 1,
//     },
//     input: {
//       width: "100%",
//       padding: "10px 15px",
//       borderRadius: "8px",
//       border: "1px solid #d1d5db",
//       fontSize: "14px",
//       outline: "none",
//       transition: "border-color 0.2s",
//     },
//     button: {
//       padding: "10px 20px",
//       backgroundColor: "#4f46e5", // Modern Indigo
//       color: "white",
//       border: "none",
//       borderRadius: "8px",
//       fontSize: "14px",
//       fontWeight: "600",
//       cursor: "pointer",
//       transition: "background-color 0.2s, transform 0.1s",
//     }
//   };

//   return (
//     <section style={styles.section}>
//       <form onSubmit={handleFormSubmit} style={styles.form}>
//         <div style={styles.inputWrapper}>
//           <input
//             type="text"
//             className="todo-input"
//             placeholder="What needs to be done?"
//             autoComplete="off"
//             style={styles.input}
//             value={inputValue.content}
//             onChange={(event) => handleInputChange(event.target.value)}
//             // Adding a simple focus effect via inline logic
//             onFocus={(e) => (e.target.style.borderColor = "#4f46e5")}
//             onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
//           />
//         </div>
//         <div>
//           <button 
//             type="submit" 
//             className="todo-btn" 
//             style={styles.button}
//             onMouseOver={(e) => (e.target.style.backgroundColor = "#4338ca")}
//             onMouseOut={(e) => (e.target.style.backgroundColor = "#4f46e5")}
//             onMouseDown={(e) => (e.target.style.transform = "scale(0.96)")}
//             onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
//           >
//             Add Task
//           </button>
//         </div>
//       </form>
//     </section>
//   );
// };




import { useState } from "react";

export const TodoForm = ({ onAddTodo }) => {
  const [inputValue, setInputValue] = useState({ id: "", content: "", checked: false });

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (!inputValue.content.trim()) return;
    onAddTodo(inputValue);
    setInputValue({ id: "", content: "", checked: false });
  };

  const styles = {
    form: {
      display: "flex",
      alignItems: "center",
      backgroundColor: "#f9fafb", // Very light gray
      padding: "6px 6px 6px 16px",
      borderRadius: "12px",
      border: "1px solid #f3f4f6",
      margin: "20px 0",
      transition: "all 0.3s ease",
    },
    input: {
      flex: 1,
      border: "none",
      background: "transparent",
      outline: "none",
      fontSize: "15px",
      color: "#374151",
    },
    button: {
      backgroundColor: "#1a1a1a", // Minimalist black
      color: "white",
      border: "none",
      borderRadius: "8px",
      padding: "10px 18px",
      fontSize: "14px",
      fontWeight: "500",
      cursor: "pointer",
      transition: "opacity 0.2s",
    }
  };

  return (
    <form onSubmit={handleFormSubmit} style={styles.form} className="form-focus-container">
      <input
        type="text"
        placeholder="Add a new task..."
        value={inputValue.content}
        onChange={(e) => setInputValue({ id: e.target.value, content: e.target.value, checked: false })}
        style={styles.input}
      />
      <button 
        type="submit" 
        style={styles.button}
        onMouseOver={(e) => e.target.style.opacity = "0.8"}
        onMouseOut={(e) => e.target.style.opacity = "1"}
      >
        Add
      </button>
    </form>
  );
};