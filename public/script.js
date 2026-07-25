const form = document.getElementById('feedback-form');
const message = document.getElementById('message');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    message.textContent = 'Submitting your feedback...';

    try {
      const response = await fetch('/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'An unexpected error occurred.');
      }

      message.textContent = result.message;
      form.reset();
    } catch (error) {
      message.textContent = error.message;
    }
  });
}

async function loadFeedbackList() {
  const container = document.getElementById('feedback-list');
  if (!container) return;

  try {
    const response = await fetch('/feedback');
    const feedbackList = await response.json();

    if (!feedbackList.length) {
      container.innerHTML = '<p class="empty">No feedback submitted yet.</p>';
      return;
    }

    const rows = feedbackList
      .slice()
      .reverse()
      .map((item) => `
        <tr>
          <td>${item.name}</td>
          <td>${item.email}</td>
          <td>${item.feedback}</td>
          <td>${new Date(item.createdAt).toLocaleString()}</td>
        </tr>
      `)
      .join('');

    container.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Email</th>
              <th>Feedback</th>
              <th>Date & Time</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  } catch (error) {
    container.innerHTML = '<p class="empty">Unable to load feedback right now.</p>';
  }
}

window.addEventListener('DOMContentLoaded', loadFeedbackList);
