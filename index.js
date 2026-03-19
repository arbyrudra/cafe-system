export default {
  async fetch(request, env) {
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyevi_-feHAkAWSmXf-wHpQ1twZtcPTGgJmbbu0h9IzpXarhRNKiu5Y26IP6GFjYwxSgQ/exec";
    
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type" } });
    }

    if (request.method === "POST") {
      const body = await request.json();
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(body)
      });
      const result = await response.text();
      return new Response(result, { headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } });
    }
    
    return new Response("ScanX API Running", { status: 200 });
  }
}