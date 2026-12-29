import Morphik from 'morphik';

test('the client offers retrieval without legacy chat', () => {
  const client = new Morphik({ apiKey: 'test', baseURL: 'http://localhost:4010' });
  expect(client.retrieve).toBeDefined();
  expect(client).not.toHaveProperty('chat');
  expect(Morphik).not.toHaveProperty('Chat');
});
