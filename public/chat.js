/**
 * Chat form handler - sends message and appends to chat box.
 * Used globally from HTML onsubmit="chatSend(event)".
 * @param {Event} event - Form submit event
 */
/* exported chatSend */
function chatSend (event) {
  event.preventDefault()
  const form = event.target
  const nameInput = form.querySelector('input[name="name"]')
  const textInput = form.querySelector('input[name="text"]')
  const chatBox = document.getElementById('chatBox')
  if (!nameInput || !textInput || !chatBox) return
  const name = nameInput.value.trim()
  const text = textInput.value.trim()
  if (!name || !text) return
  const line = document.createElement('div')
  line.textContent = name + ': ' + text
  line.className = 'p-2 border-bottom'
  chatBox.appendChild(line)
  chatBox.scrollTop = chatBox.scrollHeight
  textInput.value = ''
}
