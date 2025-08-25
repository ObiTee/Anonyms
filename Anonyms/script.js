// ----------------------------
// INDEX PAGE - Setup User
// ----------------------------
if (document.getElementById('profilePic')) {
    const profilePicInput = document.getElementById('profilePic');
    const profilePreview = document.getElementById('profilePreview');
    const generateBtn = document.getElementById('generateLink');
    const linkContainer = document.getElementById('linkContainer');

    // Show profile preview and hide choose file text
    profilePicInput.addEventListener('change', () => {
        const file = profilePicInput.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(e) {
            profilePreview.src = e.target.result;
            profilePreview.style.display = 'block';
            profilePicInput.style.display = 'none'; // hide choose file
            localStorage.setItem('profilePic', e.target.result);
        }
        reader.readAsDataURL(file);
    });

    // Generate message link
    generateBtn.addEventListener('click', () => {
        const username = document.getElementById('username').value;
        if (!username || !profilePreview.src) return alert("Upload profile pic & enter username!");
        localStorage.setItem('username', username);
        linkContainer.innerHTML = '';
        const link = document.createElement('a');
        link.href = "message.html";
        link.target = "_blank";
        link.innerText = "Click here to send a message";
        linkContainer.appendChild(link);
    });
}

// ----------------------------
// MESSAGE PAGE - Send Message
// ----------------------------
if (document.getElementById('anonMessage')) {
    const sendBtn = document.getElementById('sendMessage');
    const messageInput = document.getElementById('anonMessage');

    sendBtn.addEventListener('click', () => {
        const msg = messageInput.value.trim();
        if (!msg) return alert("Type a message!");

        let messages = JSON.parse(localStorage.getItem('anonMessages')) || [];
        messages.push({ text: msg, timestamp: new Date().toISOString() });
        localStorage.setItem('anonMessages', JSON.stringify(messages));

        alert("Message sent!");
        messageInput.value = '';
    });
}

// ----------------------------
// ADMIN PAGE - Display Messages
// ----------------------------
if (document.getElementById('messagesContainer')) {
    const messageBoxContainer = document.getElementById('messagesContainer');
    const messages = JSON.parse(localStorage.getItem('anonMessages')) || [];
    const profilePic = localStorage.getItem('profilePic') || '';

    messages.forEach((msg, index) => {
        const box = document.createElement('div');
        box.classList.add('message-box');

        const profile = document.createElement('img');
        profile.src = profilePic;
        profile.classList.add('profile-img');

        const header = document.createElement('div');
        header.classList.add('message-header');
        header.innerHTML = `<h2>Send me anonymous messages</h2>`;

        const content = document.createElement('div');
        content.classList.add('message-content');
        content.innerText = msg.text;

        box.appendChild(profile);
        box.appendChild(header);
        box.appendChild(content);

        // Make box downloadable individually
        box.style.cursor = 'pointer';
        box.title = 'Click to download this message';
        box.addEventListener('click', () => {
            html2canvas(box).then(canvas => {
                const link = document.createElement('a');
                link.download = `anonymous_message_${index+1}.png`;
                link.href = canvas.toDataURL();
                link.click();
            });
        });

        messageBoxContainer.appendChild(box);
    });
}
