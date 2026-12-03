export default async function handler(req, res) {

  const employees = await Promise.resolve([
    { id: 1, name: 'employee1' },
  ]);

  res.status(200).json(employees);
}