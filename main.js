// When page loads
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const courseSelect = document.getElementById('course');

  // When user clicks enroll/buy button, fill the form course and scroll to contact form
  document.querySelectorAll('.enroll-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const selectedCourse = btn.getAttribute('data-course');
      courseSelect.value = selectedCourse;
      formMessage.textContent = ''; // Clear any previous messages
      // Scroll to contact section smoothly
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Form submit event
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Simple validation
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const course = form.course.value;

    if (name === '' || email === '' || course === '') {
      formMessage.style.color = 'red';
      formMessage.textContent = 'Please fill all required fields.';
      return;
    }

    // Show thank you message
    formMessage.style.color = 'green';
    formMessage.textContent = `Thank you, ${name}! We received your interest in "${course}". We'll be in touch soon.`;

    form.reset();
  });
});
