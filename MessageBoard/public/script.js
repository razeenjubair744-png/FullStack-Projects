document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('messages-container');

    // Fetch messages from our Express API endpoint
    fetch('/api/messages')
        .then(response => response.json())
        .then(messages => {
            container.innerHTML = ''; // Clear loading text

            if (messages.length === 0) {
                container.innerHTML = '<p>No messages yet.</p>';
                return;
            }

            messages.forEach(msg => {
                const card = document.createElement('div');
                card.classList.add('message-card');

                // Format date string beautifully
                const formattedDate = new Date(msg.added).toLocaleString();

                card.innerHTML = `
                    <h3>${msg.user}</h3>
                    <p class="text">${msg.text}</p>
                    <span class="date">${formattedDate}</span>
                    <button class="view-btn" onclick="viewDetails(${msg.id})">Open Message</button>
                `;
                container.appendChild(card);
            });
        })
        .catch(err => {
            console.error('Error fetching messages:', err);
            container.innerHTML = '<p class="error">Failed to load messages.</p>';
        });
});

// Function to handle opening single message details
function viewDetails(id) {
    fetch(`/api/messages/${id}`)
        .then(res => res.json())
        .then(msg => {
            alert(`From: ${msg.user}\nDate: ${new Date(msg.added).toLocaleString()}\n\nMessage:\n"${msg.text}"`);
        })
        .catch(() => alert('Could not load message details.'));
}