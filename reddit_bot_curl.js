const { exec } = require('child_process');
const snoowrap = require("snoowrap");
const fs = require("fs");
const { GoogleGenAI } = require("@google/genai");



const ai = new GoogleGenAI({ apiKey: "AIzaSyCSz9OHNbsQQR14n0eNbnqqnEk_nrKYxec"});

const SYSTEM_PROMPT = `
Generate a professional LinkedIn post about an innovative e-commerce idea tailored for rural villages. The post should highlight the potential impact, benefits, and unique aspects of bringing e-commerce solutions to village communities. STRICTLY provide only the post content—do NOT add any explanations, hashtags, or extra text. The output will be posted directly on LinkedIn by our agent.
`;

async function handleGetRecipe() {


    const prompt = `${SYSTEM_PROMPT}\n `;
    const response = await ai.models.generateContent({
    model: "gemini-2.5-flash", 
    contents: prompt,
    config: {
    systemInstruction: "Your name is Juggad You are a mnemonic story generator..",
    },
});

    console.log(response.text);

    
 


}
// ---------------------
// REDDIT CONFIG
// ---------------------
console.log("🔧 Using credentials:");
console.log("Client ID:", "UQrDscqabYsBv5UKZz09EA");
console.log("Username:", "Fantastic_Serve_9141");
console.log("User Agent:", "Do_great_Marketing by Fantastic_Serve_9141");

const r = new snoowrap({
  userAgent: "the-marketing-guy by Responsible_Fan8593",
  clientId: "pU0u6tAGr0iZYjYHP-HQbg",
  clientSecret: "1W3WB3Heok-iXiFA0hftyRULg2ja0A",
  username: "Responsible_Fan8593",
  password: "Apple@5040"
});

// ---------------------
// Subreddit & message
// ---------------------
const TARGET_SUBREDDIT = "test"; 
const POST_TITLE = "Hello Reddit! 🚀";
const POST_BODY = "The future of e-commerce isn't just in cities; it's in transforming rural economies. We're developing a unique e-commerce initiative specifically designed for village communities, focusing on unlocking their true potential.\n\nThis platform aims to empower local artisans, farmers, and small businesses by providing them direct access to broader markets, showcasing their unique products to a global audience. Simultaneously, it will bring essential goods and services directly to villagers' doorsteps, reducing travel burdens and improving quality of life.\n\nOur innovative approach incorporates simplified user interfaces, community-led last-mile logistics, and local payment integration, ensuring accessibility and sustainability. By fostering digital literacy and creating local entrepreneurial opportunities, we envision a profound socio-economic impact. This isn't just about transactions; it's about building resilient, connected, and prosperous rural futures. Let's champion inclusive growth.";

// ---------------------
// LINKEDIN CONFIG
// ---------------------
const LINKEDIN_ACCESS_TOKEN = "AQU1_gAgy60yLOd5Zeqoke77-Yji5smg_NeSS89ZWGjMW8kpZ070-u99kvnpvzU4Aqqiqhx6xChEsj2_obp6ZBlmBWsMnTAt6JrWFRRyQeC6yIOLIB8yfwNqt2DZv2tSS6wRSQQwn5Yp2VaCJ4JcB09Iw-d4ox5ZwS-yynMJK4eSx_OExiiiQLIFioEMwI04jS8vfIiU3ctjfGNXeZ_G_Z31WRA79cJ0kjmboHLO-PPo_unhRHpQUTpjlNKIdMYRksIa9eF1KpsnQKygRb4Dw31bF1lNkONIWbvK3-N1xME5QkQ7TA-h4inEJmpgxbafQDZ-XC6FX0q7zDFfuRic9ve4qCk82Q";
const LINKEDIN_CLIENT_ID = "86b0a1ktwec6bi";
const LINKEDIN_USER_ID = "9U3b6BbKQd";
let POST_MESSAGE = "";

// ---------------------
// REDDIT POST FUNCTION
// ---------------------
async function postToReddit() {
  try {
    console.log("🔍 Attempting to authenticate with Reddit...");
    
    // Test authentication first
    const me = await r.getMe();
    console.log("✅ Authentication successful! Logged in as:", me.name);
    
    console.log(`📝 Attempting to post to r/${TARGET_SUBREDDIT}...`);
    const submission = await r.getSubreddit(TARGET_SUBREDDIT).submitSelfpost({
      title: POST_TITLE,
      text: POST_BODY
    });
    console.log("✅ Post submitted successfully!");
    console.log("🔗 Link:", await submission.url);
  } catch (error) {
    console.error("❌ Error posting:", error.message);
    console.error("Full error:", error);
    if (error.response) {
      console.error("Response data:", error.response.body);
    }
  }
}

// ---------------------
// LINKEDIN POST FUNCTION (using curl)
// ---------------------
function runCurlCommand(command) {
  return new Promise((resolve, reject) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        reject(error);
        return;
      }
      if (stderr) {
        console.log("Curl stderr:", stderr);
      }
      resolve(stdout);
    });
  });
}

async function postToLinkedIn() {
  try {
    console.log("🔍 Attempting to post to LinkedIn using curl...");

    // Use the known User ID directly (skip profile fetch due to permissions)
    const personUrn = LINKEDIN_USER_ID;
    console.log("👤 Using Person URN:", personUrn);

    // Create the post data
    const postData = {
      author: `urn:li:person:${personUrn}`,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: {
            text: POST_MESSAGE
          },
          shareMediaCategory: "NONE"
        }
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
      }
    };

    // Write post data to a temporary file to avoid JSON escaping issues
    const fs = require('fs');
    const tempFile = 'temp_post_data.json';
    fs.writeFileSync(tempFile, JSON.stringify(postData, null, 2));

    // Create the curl command for posting using file input
    const postCommand = `curl.exe -X POST -H "Authorization: Bearer ${LINKEDIN_ACCESS_TOKEN}" -H "X-Restli-Protocol-Version: 2.0.0" -H "Content-Type: application/json" -d @${tempFile} https://api.linkedin.com/v2/ugcPosts`;
    
    console.log("📝 Creating LinkedIn post...");
    console.log("📄 Post data:", JSON.stringify(postData, null, 2));
    const response = await runCurlCommand(postCommand);
    console.log("✅ Post response:", response);
    
    // Clean up temp file
    fs.unlinkSync(tempFile);
    
    const responseData = JSON.parse(response);
    
    if (responseData.id) {
      console.log("✅ Post submitted successfully on LinkedIn!");
      console.log("🔗 Post URN:", responseData.id);
      console.log("🌐 Check your LinkedIn profile to see the post!");
      console.log("📱 LinkedIn URL: https://www.linkedin.com/in/your-profile/");
    } else {
      console.log("⚠️ Post response received but no ID found:", responseData);
    }
    
    return responseData;

  } catch (error) {
    console.error("❌ Error posting to LinkedIn:");
    console.error("Error:", error.message);
    
    if (error.stdout) {
      console.error("Curl output:", error.stdout);
    }
    if (error.stderr) {
      console.error("Curl error:", error.stderr);
    }
    
    // Clean up temp file if it exists
    try {
      const fs = require('fs');
      if (fs.existsSync('temp_post_data.json')) {
        fs.unlinkSync('temp_post_data.json');
      }
    } catch (cleanupError) {
      // Ignore cleanup errors
    }
  }
}

// ---------------------
// RUN
// ---------------------

// Generate Gemini post and then post to LinkedIn
async function main() {
  try {
    const prompt = `${SYSTEM_PROMPT}\n`;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Your name is Juggad. You are a professional LinkedIn post generator.",
      },
    });
    POST_MESSAGE = response.text;
    console.log("\n--- Gemini LinkedIn/Reddit Post Content ---\n", POST_MESSAGE, "\n------------------------------\n");
    await postToReddit();
    await postToLinkedIn();
  } catch (err) {
    console.error("Error generating Gemini post:", err);
  }
}

main();
