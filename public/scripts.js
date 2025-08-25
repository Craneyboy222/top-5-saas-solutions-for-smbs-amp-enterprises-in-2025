document.addEventListener('DOMContentLoaded', function() {
  console.log('Application Initialized');

  const buttons = document.querySelectorAll('.button');

  buttons.forEach(button => {
    button.addEventListener('click', function() {
      alert('Button clicked!');
    });
  });

  // Error handling example
  try {
    // Simulated code
    throw new Error('Simulated error');
  } catch (error) {
    console.error('An error occurred:', error);
    // Implement further error handling logic here
  }

  // Example of secure coding practice
  const userToken = sessionStorage.getItem('userToken');
  if (userToken) {
    console.log('User authenticated');
  } else {
    console.warn('User not authenticated');
  }
});