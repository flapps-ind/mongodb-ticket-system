const ticketForm = document.getElementById("ticket-form");
const ticketInput = document.getElementById("ticket-input");
const ticketList = document.getElementById("ticket-list");
const message = document.getElementById("message");

const API_URL = "http://localhost:3000/api/tickets";

// GET: Load all tickets
async function loadTickets() {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Could not load tickets");
        }

        const tickets = result.tickets;

        ticketList.innerHTML = "";

        tickets.forEach(ticket => {
            const li = document.createElement("li");

            if (ticket.completed) {
                li.classList.add("completed");
            }

            const title = document.createElement("span");
            title.textContent = ticket.title;

            const completeButton = document.createElement("button");
            completeButton.textContent = ticket.completed ? "Undo" : "Complete";

            completeButton.addEventListener("click", () => {
                toggleTicket(ticket);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.classList.add("delete-button");

            deleteButton.addEventListener("click", () => {
                deleteTicket(ticket._id);
            });

            const actions = document.createElement("div");
            actions.append(completeButton, deleteButton);

            li.append(title, actions);
            ticketList.appendChild(li);
        });

    } catch (error) {
        console.error(error);
        message.textContent = error.message;
    }
}

// POST: Create a ticket
ticketForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = ticketInput.value.trim();

    if (!title) {
        message.textContent = "Please enter a task.";
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        const result = await response.json();

        if (!response.ok) {
            message.textContent = result.message || "Could not add ticket.";
            return;
        }

        ticketInput.value = "";
        message.textContent = "Ticket added!";

        loadTickets();

    } catch (error) {
        console.error(error);
        message.textContent = "Could not connect to the server.";
    }
});

// PATCH: Update ticket completion
async function toggleTicket(ticket) {
    try {
        const response = await fetch(API_URL, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: ticket._id,
                completed: !ticket.completed
            })
        });

        const result = await response.json();

        if (!response.ok) {
            message.textContent = result.message || "Could not update ticket.";
            return;
        }

        message.textContent = "Ticket updated!";
        loadTickets();

    } catch (error) {
        console.error(error);
        message.textContent = "Could not connect to the server.";
    }
}

// DELETE: Remove a ticket
async function deleteTicket(id) {
    try {
        const response = await fetch(API_URL, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id })
        });

        const result = await response.json();

        if (!response.ok) {
            message.textContent = result.message || "Could not delete ticket.";
            return;
        }

        message.textContent = "Ticket deleted!";
        loadTickets();

    } catch (error) {
        console.error(error);
        message.textContent = "Could not connect to the server.";
    }
}

// Initial load
loadTickets();
