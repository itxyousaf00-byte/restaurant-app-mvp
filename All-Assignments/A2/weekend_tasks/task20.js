const statusMeaning = (code) => {
  const first = String(code)[0];
  if (first === "2") return "success";
  if (first === "4") return "client error";
  if (first === "5") return "server error";
  return "other";
};
[201, 404, 500].forEach((c) => console.log(c, statusMeaning(c)));
