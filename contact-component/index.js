const form = document.querySelector('form');
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const formData = {
        name: form.querySelector('input[type="text"]').value,
        phone: form.querySelector('input[type="number"]').value,
        email: form.querySelector('input[type="email"]').value,
        message: form.querySelector('textarea[name="message"]').value
    };
    form.reset();
    const div = document.querySelector('aside');
    div.innerHTML = `
        <h2>Submitted Data</h2>
        <p><strong>Name:</strong> ${formData.name}</p>
        <p><strong>Phone:</strong> ${formData.phone}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Message:</strong> ${formData.message}</p>
    `;
})
