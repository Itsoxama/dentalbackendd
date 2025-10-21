
/** 
const http = require("http");

const data = JSON.stringify({
  companyName: "Barton Dental",
  email: "it@gmail.com",
  password: "1234",
  status: "pending"
});

const options = {
  hostname: "localhost",
  port: 4000,
  path: "/api/auth/signup",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": data.length,
  },
};

const req = http.request(options, (res) => {
  let body = "";

  res.on("data", (chunk) => {
    body += chunk;
  });

  res.on("end", () => {
    console.log("✅ Response:", body);
  });
});

req.on("error", (error) => {
  console.error("❌ Error:", error.message);
});

req.write(data);
req.end();
**/

const http = require("http");

const data = JSON.stringify({
  "callMinutes": 32,
  "date": "2025-05-18",
  "time": "10:40 AM",
  "status": "booked",
  "duration": "2:22"
}
);

const options = {
  hostname: "localhost",
  port: 4000,
  path: "/api/analytics",
  method: "POST",
  headers: {
"Authorization":"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZjUxYmFlMDVmMTQ5ZWQ5MDAzY2MyNiIsImVtYWlsIjoiaXRAZ21haWwuY29tIiwiaWF0IjoxNzYwODkzOTM2LCJleHAiOjE3NjE0OTg3MzZ9.ULyH60YOy9_CMCpldGvxOZjwu4QuoBoBTMiTgLDWnzY",
    "Content-Type": "application/json",
    "Content-Length": data.length,
  },
};

const req = http.request(options, (res) => {
  let body = "";

  res.on("data", (chunk) => {
    body += chunk;
  });

  res.on("end", () => {
    console.log("✅ Response:", body);
  });
});

req.on("error", (error) => {
  console.error("❌ Error:", error.message);
});

req.write(data);
req.end();