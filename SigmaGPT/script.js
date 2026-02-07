const textarea = document.getElementById('chatInput');

textarea.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = this.scrollHeight + 'px';
});

textarea.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

function sendMessage() {
    const message = textarea.value.trim();
    if (message) {
        console.log('Sending message:', message);
        textarea.value = '';
        textarea.style.height = 'auto';
    }
}
