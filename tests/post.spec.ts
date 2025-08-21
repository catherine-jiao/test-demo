
import { test, expect } from '@playwright/test';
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

  console.log(response);
  
  expect(response.status()).toBe(202);
  //const body = await response.json();
  //expect(body.name).toBe('John Doe');
});