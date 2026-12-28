const req = { params: { id: "6701c4" }, body: { status: "Ready" } };
const { id } = req.params;
const { status } = req.body;
console.log(id, status);
