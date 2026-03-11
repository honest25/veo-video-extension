document.getElementById("generateBtn").addEventListener("click", generateVideo);

async function generateVideo(){

const apiKey = document.getElementById("apiKey").value;
const prompt = document.getElementById("prompt").value;

document.getElementById("status").innerText="Generating video...";

const url = "https://generativelanguage.googleapis.com/v1beta/models/veo-2:generateVideo?key="+apiKey;

const body = {
  prompt: {
    text: prompt
  },
  videoConfig: {
    durationSeconds: 8,
    fps: 24,
    aspectRatio: "16:9"
  }
};

try{

const response = await fetch(url,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(body)
});

const data = await response.json();

console.log(data);

document.getElementById("status").innerText="Video generation started. Check console for response.";

}catch(error){

document.getElementById("status").innerText="Error generating video";

}

}
