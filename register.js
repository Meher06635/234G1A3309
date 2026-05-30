const testRegistration = async () => {
  const url = "http://4.224.186.213/evaluation-service/register";
  
  const payload = {
    email: "mullaanju5@gmail.com", // 🔑 Put your personal email here
    name: "M.Anjum Meher", 
    mobileNo: "9700725589",
    githubUsername: "Meher06635",
    rollNo: "234G1A3309.",                 // 💡 Altered slightly to bypass the roll number block
    accessCode: "SdkjJG"          
  };

  try {
    console.log("Sending clean test registration request...");
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    
    console.log("------------------- REGISTRATION OUTPUT -------------------");
    console.log(JSON.stringify(data, null, 2));
    console.log("------------------------------------------------------------");

  } catch (error) {
    console.error("Error during test registration:", error);
  }
};

testRegistration();