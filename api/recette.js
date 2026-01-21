<div style="max-width:720px">
  <h2>Mon Frigo Chef</h2>

  <label>Ingrédients (séparés par des virgules)</label><br/>
  <textarea id="ingredients" rows="4" style="width:100%"></textarea><br/><br/>

  <label>Personnes</label><br/>
  <input id="personnes" type="number" value="2" min="1" style="width:120px"/><br/><br/>

  <label>Contraintes (optionnel)</label><br/>
  <input id="contraintes" type="text" style="width:100%"/><br/><br/>

  <button id="btn">Générer ma recette</button>
  <p id="status"></p>
  <pre id="result" style="white-space:pre-wrap;"></pre>
</div>

<script>
const API_URL = "https://monfrigochef.vercel.app/api/recette"; // <- change ici

document.getElementById("btn").addEventListener("click", async () => {
  const ingredients = document.getElementById("ingredients").value.trim();
  const personnes = Number(document.getElementById("personnes").value || 2);
  const contraintes = document.getElementById("contraintes").value.trim();

  document.getElementById("status").textContent = "⏳ Génération en cours…";
  document.getElementById("result").textContent = "";

  try {
    const r = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingredients, personnes, contraintes })
    });

    const data = await r.json();
    if (!r.ok) throw new Error(data?.error || "Erreur API");

    document.getElementById("result").textContent = data.recipe;
    document.getElementById("status").textContent = "✅ Recette prête !";
  } catch (e) {
    document.getElementById("status").textContent = "❌ " + e.message;
  }
});
</script>
