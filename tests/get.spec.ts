import { test, expect } from '@playwright/test';

test('Authenticated API call', async ({ request }) => {
  const response = await request.get('http://localhost:18083/api/v5/clients', {
    headers: {
      'Authorization': `Basic YmZmYTA0OTlkNGE0ZWE4NzpSZHEyOEpzTzBZVHlZZDZqQTdVWFI5QjBROUNIRGxPNUVDRld6Y2RDWFVqdkk=`,
      'Accept': '*/*',
    },
  });

  console.log('response is -------------------');
  console.log(response);
  console.log(' ----------------------------');
  console.log('');

  expect(response.status()).toBe(200);
  console.log('*****************')
  console.log(response.status());

  const body = await response.json();
  console.log(body);
  expect(body.meta.count).toBeGreaterThanOrEqual(0);
});

test('POST ', async ({ request }) => {
  const response = await request.post('http://localhost:18083/api/v5/publish', {
    headers: {
      'Authorization': `Basic YmZmYTA0OTlkNGE0ZWE4NzpSZHEyOEpzTzBZVHlZZDZqQTdVWFI5QjBROUNIRGxPNUVDRld6Y2RDWFVqdkk=`,
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    data: {
      "topic": "testtopic/1",
      "payload": "44 from postman",
      "qos": 1,
      "retain": false
    },
  });


  expect(response.status()).toBe(202);
  //const body = await response.json();
  //expect(body.name).toBe('John Doe');
});





