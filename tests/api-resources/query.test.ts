import Morphik from 'morphik';

test('retrieval uses the search endpoint and preserves filters', async () => {
  const input = { query: 'Shipping', k: 2, filters: { category: 'policy' } };
  const client = new Morphik({
    apiKey: 'test',
    baseURL: 'https://example.invalid',
    fetch: async (url, init) => {
      expect(String(url)).toBe('https://example.invalid/retrieve/chunks');
      expect(init?.method).toBe('POST');
      expect(JSON.parse(String(init?.body))).toEqual(input);
      return new Response('[]', { headers: { 'Content-Type': 'application/json' } });
    },
  });

  expect(client).not.toHaveProperty('query');
  expect(Morphik).not.toHaveProperty('Query');
  expect(client.ingest).not.toHaveProperty('documentQuery');
  expect(client.ingest.ingestFile).toBeInstanceOf(Function);
  expect(await client.retrieve.chunks.create(input)).toEqual([]);
});
