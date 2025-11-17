import { useState, useEffect } from "react";
import api from "../api";
import Note from "../components/Note"
import "../styles/Home.css"



function Home() {
    const [notes, setNotes] = useState([]);
    const [content, setContent] = useState("");
    const [title, setTitle] = useState("");

    // React hook to tell React to run some code after the component renders
    useEffect(() => {
        getNotes();
    }, []);
    //[] means: "Only run this ONE TIME, immediately after the component first appears on the screen."
    // Without [], The code would run every single time the screen updates


    //This code is a function designed to fetch a list of notes from a backend server and then save them so they can be displayed on your screen.
    const getNotes = () => {
        api
            .get("/api/notes/")
            .then((res) => res.data)
            .then((data) => { setNotes(data); console.log(data) ;})
            .catch((error) => alert(error));
    };

    const deleteNote = (id) => {
        //use backticks (`) for template literals:
        api.delete(`/api/notes/delete/${id}/`).then((res) => {
            if (res.status === 204) alert("Note deleted!");
            else alert("Failed to delete note.");
            getNotes();
        }).catch((error) => alert(error))

    }

    //e means come from a form
    const createNote = (e) => {
        e.preventDefault()
        api
            .post("/api/notes/", { content, title })
            .then((res) => {
                if (res.status === 201) alert("Note created!");
                else alert("Failed to make note.");
                getNotes();
        })
        .catch((err) => alert(err));

    }
//createNote is a function
    return (
        <div>
            <div>
                <h2>Notes</h2>
                {notes.map((note) => (
                    <Note note={note} onDelete={deleteNote} key={note.id} />
                ))}
            </div>
            <h2>Create a Note</h2>
            <form onSubmit={createNote}>
                <label htmlFor="title">Title:</label>
                <br />
                <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    onChange={(e) => setTitle(e.target.value)}
                    value={title}
                />
                <label htmlFor="content">Content:</label>
                <br />
                <textarea
                    id="content"
                    name="content"
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                ></textarea>
                <br />
                <input type="submit" value="Submit"></input>
            </form>
        </div>
    );
}

export default Home;



// <form onSubmit={createNote}>
// "When the user submits this form (usually by pressing Enter or clicking a Submit button), run the function createNote."







// 2. The Request
// JavaScript

//     api
//         .get("/api/notes/")
// What it does: api is likely a tool (like a library called Axios) that acts as a messenger. It sends a GET request to the address /api/notes/.

// The goal: It is asking the backend: "Please give me the list of notes."

// 3. The "Promise" Chain (The .then parts)
// In JavaScript, requesting data takes time. Instead of freezing the app while waiting, JavaScript uses Promises. You can read .then() as "Once that is finished, do this next..."

// JavaScript

//         .then((res) => res.data)
// Step 1: When the server finally replies, the response comes back in a variable named res (short for response).

// The Action: This line opens the response package. The actual list of notes is usually hidden inside a property called .data. It extracts that data and passes it to the next step.

// JavaScript

//         .then((data) => setNotes(data))
// Step 2: Now that we have the raw data (the list of notes), we need to save it.

// The Action: setNotes is almost certainly a React State function. It tells your application: "Take this new data, save it to memory, and refresh the screen so the user can see it."

// 4. The Safety Net
// JavaScript

//         .catch((error) => alert(error));
// };
// What it does: If anything goes wrong in the steps above (e.g., the server is down, or you aren't logged in), the code jumps straight here.

// The Action: It creates a browser pop-up (alert) showing the error message.






// In standard HTML, an <input> manages its own internal state (it remembers what you typed). In React, we want the code (the State) to be the single source of truth, not the browser's HTML.

// Here is the breakdown of how the two most important lines interact:

// 1. The "Output" (value={title})
// JavaScript

// value={title}
// What it does: It forces the input box to display only what is currently stored in your React variable named title.

// The Catch: If you only had this line, the input box would be "read-only." You would try to type, but since the variable title hasn't changed yet, React would instantly force the box back to empty.

// 2. The "Input" (onChange)
// JavaScript

// onChange={(e) => setTitle(e.target.value)}
// What it does: This is the bridge that updates the variable.

// e: The "Event Object" (contains info about what just happened).

// e.target: The specific HTML element that triggered the event (the input box).

// e.target.value: The text currently inside that box (including the character you just typed).

// setTitle(...): This updates your React State.

// The Cycle of a Controlled Component
// Since you are a CS student, it helps to visualize this as a feedback loop rather than just a text box:

// User types 'A': The browser fires an event.

// onChange catches it: It extracts 'A' and calls setTitle('A').

// React Re-renders: React sees the state changed.

// Update UI: React redraws the input, and because value={title}, the input now shows 'A'.


