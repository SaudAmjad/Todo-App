// import { useEffect, useState } from "react";

// export const TodoDate = () => {

//         const [dateTime, setDateTime] = useState("");

//         useEffect(() => {
//         const interval = setInterval(() => {
//             const now = new Date();
//             const formattedDate = now.toLocaleDateString();
//             const formattedTime = now.toLocaleTimeString();

//             setDateTime(`${formattedDate} - ${formattedTime}`);
//         }, 1000);

//         setInterval(() => {
//             getDateTime();
//         }, 1000);

//         return () => clearInterval(interval);

//     }, {});

//     return<h2 className="date-time">{dateTime}</h2>


// };


import { useEffect, useState } from "react";

export const TodoDate = () => {
    const [dateTime, setDateTime] = useState("");

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const formattedDate = now.toLocaleDateString('en-GB', {
                day: 'numeric', month: 'short', year: 'numeric'
            });
            const formattedTime = now.toLocaleTimeString([], { 
                hour: '2-digit', minute: '2-digit' 
            });
            setDateTime(`${formattedDate} • ${formattedTime}`);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return <h2 className="date-time">{dateTime}</h2>;
};