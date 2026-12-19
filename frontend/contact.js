const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", async () => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    alert("filll all fields");
    return;
  }
  // y phla tha  const response = await fetch("http://localhost:5000/contact",

  //Is ka matlab: jab aap apne computer pe Live Server se test karein to purana localhost:5000 use hoga, aur jab website Vercel pe khule to sirf /contact use hoga. Is tarah dono jagah chalega aur dobara badalna nahi parega.
  try {
    const API = ["localhost", "127.0.0.1"].includes(location.hostname) ? "http://localhost:5000" : "";
    const response = await fetch(API + "/contact", {
    
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, message }),
    });

    const data = await response.json();

    if (data.success) {
      alert("Message has been sent!");
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("subject").value = "";
      document.getElementById("message").value = "";
    } else {
      alert(data.error);
    }
  } catch (err) {
    alert("Server connection not occur");
  }
});