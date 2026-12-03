export default async function handler(req, res) {

  const users = await Promise.resolve([
    { id: 1, name: 'John' },
    { id: 2, name: 'Mary' },
    { id: 3, name: 'David' }
  ]);

  res.status(200).json(users);
}