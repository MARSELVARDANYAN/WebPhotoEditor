export const removeBg = (file: FormData) =>
  fetch("http://localhost:3001/api/removebg", {
    method: "POST",
    body: file,
  });
