// import { MdCheck, MdDeleteForever } from "react-icons/md";

// export const TodoList = ({ 
//     data, 
//     onHandleDeleteTodo, 
//     onHandleCheckedTodo, 
//     checked

//     }) => {
//     return (
//         <li  className="todo-item">
//             <span className={checked ? "checkList" : "notCheckList"}>{data}</span>
//             <button className="check-btn" onClick={() => onHandleCheckedTodo(data)}>
//                 <MdCheck />
//             </button>
//             <button className="delete-btn" onClick={() => onHandleDeleteTodo(data)}>
//                 <MdDeleteForever />
//             </button>
//         </li>

//     );
// };

// import { MdCheck, MdDeleteForever } from "react-icons/md";

// export const TodoList = ({ 
//     data, 
//     onHandleDeleteTodo, 
//     onHandleCheckedTodo, 
//     checked 
// }) => {

//     // --- Modern Inline Styles ---
//     const styles = {
//         item: {
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             backgroundColor: "#ffffff",
//             padding: "10px 16px",
//             margin: "8px 0",
//             borderRadius: "10px",
//             boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
//             border: "1px solid #f0f0f0",
//             transition: "transform 0.2s ease, box-shadow 0.2s ease",
//             listStyle: "none",
//         },
//         text: {
//             flex: 1,
//             fontSize: "15px",
//             color: checked ? "#9ca3af" : "#374151", // Muted gray if checked
//             textDecoration: checked ? "line-through" : "none",
//             transition: "color 0.3s ease",
//             cursor: "default",
//         },
//         btnGroup: {
//             display: "flex",
//             gap: "8px",
//         },
//         actionBtn: (type) => ({
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             width: "32px",
//             height: "32px",
//             borderRadius: "8px",
//             border: "none",
//             cursor: "pointer",
//             fontSize: "18px",
//             transition: "all 0.2s ease",
//             backgroundColor: type === "check" 
//                 ? (checked ? "#22c55e" : "#f0fdf4") 
//                 : "#fef2f2",
//             color: type === "check" 
//                 ? (checked ? "white" : "#22c55e") 
//                 : "#c30707",
//         })
//     };

//     return (
//         <li 
//             style={styles.item} 
//             onMouseOver={(e) => {
//                 e.currentTarget.style.transform = "translateY(-2px)";
//                 e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
//             }}
//             onMouseOut={(e) => {
//                 e.currentTarget.style.transform = "translateY(0)";
//                 e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.05)";
//             }}
//         >
//             <span style={styles.text}>
//                 {data}
//             </span>
            
//             <div style={styles.btnGroup}>
//                 <button 
//                     title="Complete Task"
//                     style={styles.actionBtn("check")} 
//                     onClick={() => onHandleCheckedTodo(data)}
//                     onMouseOver={(e) => {
//                         if(!checked) e.currentTarget.style.backgroundColor = "#dcfce7";
//                     }}
//                     onMouseOut={(e) => {
//                         if(!checked) e.currentTarget.style.backgroundColor = "#f0fdf4";
//                     }}
//                 >
//                     <MdCheck />
//                 </button>

//                 <button 
//                     title="Delete Task"
//                     style={styles.actionBtn("delete")} 
//                     onClick={() => onHandleDeleteTodo(data)}
//                     onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#fee2e2"}
//                     onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#fef2f2"}
//                 >
//                     <MdDeleteForever />
//                 </button>
//             </div>
//         </li>
//     );
// };


// import { useState, useEffect, useRef } from "react";
// import { HiDotsVertical } from "react-icons/hi"; // Install: npm install react-icons

// export const TodoList = ({ 
//     data, 
//     onHandleDeleteTodo, 
//     onHandleCheckedTodo, 
//     checked 
// }) => {
//     const [showMenu, setShowMenu] = useState(false);
//     const menuRef = useRef(null);

//     // Close menu when clicking outside
//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (menuRef.current && !menuRef.current.contains(event.target)) {
//                 setShowMenu(false);
//             }
//         };
//         document.addEventListener("mousedown", handleClickOutside);
//         return () => document.removeEventListener("mousedown", handleClickOutside);
//     }, []);

//     const styles = {
//         item: {
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             padding: "12px 0",
//             borderBottom: "1px solid #f9fafb", // Very faint divider
//             position: "relative",
//             listStyle: "none",
//         },
//         text: {
//             flex: 1,
//             fontSize: "15px",
//             color: checked ? "#d1d5db" : "#374151",
//             textDecoration: checked ? "line-through" : "none",
//             transition: "color 0.2s ease",
//         },
//         menuBtn: {
//             background: "none",
//             border: "none",
//             color: "#9ca3af",
//             cursor: "pointer",
//             padding: "8px",
//             display: "flex",
//             alignItems: "center",
//             borderRadius: "6px",
//             transition: "background 0.2s",
//         },
//         dropdown: {
//             position: "absolute",
//             right: "0",
//             top: "40px",
//             backgroundColor: "#ffffff",
//             border: "1px solid #f3f4f6", // Use border instead of shadow
//             borderRadius: "8px",
//             zIndex: 10,
//             width: "100px",
//             overflow: "hidden",
//             display: showMenu ? "block" : "none",
//         },
//         dropItem: (isDelete) => ({
//             width: "100%",
//             padding: "10px 12px",
//             border: "none",
//             background: "none",
//             textAlign: "left",
//             fontSize: "13px",
//             fontWeight: "500",
//             cursor: "pointer",
//             color: isDelete ? "#ef4444" : "#374151",
//             transition: "background 0.2s",
//         })
//     };

//     return (
//         <li style={styles.item}>
//             <span style={styles.text}>{data}</span>
            
//             <div ref={menuRef}>
//                 <button 
//                     style={styles.menuBtn} 
//                     onClick={() => setShowMenu(!showMenu)}
//                     onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#f9fafb"}
//                     onMouseOut={(e) => e.currentTarget.style.backgroundColor = "transparent"}
//                 >
//                     <HiDotsVertical />
//                 </button>

//                 <div style={styles.dropdown}>
//                     <button 
//                         style={styles.dropItem(false)}
//                         onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#f9fafb"}
//                         onMouseOut={(e) => e.currentTarget.style.backgroundColor = "transparent"}
//                         onClick={() => {
//                             onHandleCheckedTodo(data);
//                             setShowMenu(false);
//                         }}
//                     >
//                         {checked ? "Undo" : "Done"}
//                     </button>
//                     <button 
//                         style={styles.dropItem(true)}
//                         onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#fef2f2"}
//                         onMouseOut={(e) => e.currentTarget.style.backgroundColor = "transparent"}
//                         onClick={() => {
//                             onHandleDeleteTodo(data);
//                             setShowMenu(false);
//                         }}
//                     >
//                         Delete
//                     </button>
//                 </div>
//             </div>
//         </li>
//     );
// };


import { useState, useEffect, useRef } from "react";
import { HiDotsVertical } from "react-icons/hi";

export const TodoList = ({ data, onHandleDeleteTodo, onHandleCheckedTodo, checked }) => {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const styles = {
        item: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 0",
            borderBottom: "1px solid #fcfcfc",
            position: "relative",
        },
        text: {
            flex: 1,
            fontSize: "15px",
            color: "#374151",
        },
        menuBtn: {
            background: "none",
            border: "none",
            color: "#9ca3af",
            cursor: "pointer",
            padding: "8px",
            borderRadius: "50%",
        },
        dropdown: {
            position: "absolute",
            right: "0",
            top: "40px",
            backgroundColor: "#ffffff",
            border: "1px solid #f3f4f6",
            borderRadius: "12px",
            zIndex: 100,
            width: "110px",
            padding: "4px",
        },
        dropItem: (isDelete) => ({
            width: "100%",
            padding: "10px",
            border: "none",
            background: "none",
            textAlign: "left",
            fontSize: "13px",
            fontWeight: "500",
            borderRadius: "8px",
            cursor: "pointer",
            color: isDelete ? "#ef4444" : "#374151",
        })
    };

    return (
        <li style={styles.item} className="todo-item-anim">
            <span className={checked ? "checkList" : "notCheckList"} style={styles.text}>
                {data}
            </span>
            
            <div ref={menuRef}>
                <button 
                    style={styles.menuBtn} 
                    onClick={() => setShowMenu(!showMenu)}
                >
                    <HiDotsVertical />
                </button>

                {showMenu && (
                    <div style={styles.dropdown} className="dropdown-anim">
                        <button 
                            style={styles.dropItem(false)}
                            onClick={() => { onHandleCheckedTodo(data); setShowMenu(false); }}
                            onMouseOver={(e) => e.target.style.backgroundColor = "#f9fafb"}
                            onMouseOut={(e) => e.target.style.backgroundColor = "transparent"}
                        >
                            {checked ? "Undo" : "Done"}
                        </button>
                        <button 
                            style={styles.dropItem(true)}
                            onClick={() => { onHandleDeleteTodo(data); setShowMenu(false); }}
                            onMouseOver={(e) => e.target.style.backgroundColor = "#fef2f2"}
                            onMouseOut={(e) => e.target.style.backgroundColor = "transparent"}
                        >
                            Delete
                        </button>
                    </div>
                )}
            </div>
        </li>
    );
};