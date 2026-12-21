const API_URL = "http://127.0.0.1:8000/api/livres";

const alertBox = document.getElementById("alertBox");
const form = document.getElementById("livreForm");
const formTitle = document.getElementById("formTitle");
const livreIdInput = document.getElementById("livreId");
const titreInput = document.getElementById("titre");
const auteurInput = document.getElementById("auteur");
const prixInput = document.getElementById("prix");
const quantiteInput = document.getElementById("quantite");
const btnSubmit = document.getElementById("btnSubmit");
const btnCancel = document.getElementById("btnCancel");
const btnRefresh = document.getElementById("btnRefresh");
const tableBody = document.getElementById("livresTableBody");

let livresCache = [];

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function afficherMessage(type, htmlContent) {
    alertBox.className = `alert alert-${type}`;
    alertBox.innerHTML = htmlContent;
}

function extraireErreurs(data) {
    if (data && data.errors) {
        const messages = Object.values(data.errors).flat();
        return `<ul class="mb-0 ps-3">${messages.map((msg) => `<li>${escapeHtml(msg)}</li>`).join("")}</ul>`;
    }
    return escapeHtml(data?.message || "Une erreur est survenue.");
}

function reinitialiserFormulaire() {
    form.reset();
    livreIdInput.value = "";
    formTitle.textContent = "Ajouter un livre";
    btnSubmit.textContent = "Ajouter";
    btnCancel.classList.add("d-none");
}

function afficherTableau(livres) {
    if (!livres.length) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">Aucun livre enregistré pour le moment.</td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = livres.map((livre) => `
        <tr>
            <td>${escapeHtml(livre.id)}</td>
            <td>${escapeHtml(livre.titre)}</td>
            <td>${escapeHtml(livre.auteur)}</td>
            <td>${Number(livre.prix).toFixed(2)}</td>
            <td>${escapeHtml(livre.quantite)}</td>
            <td class="text-end">
                <button type="button" class="btn btn-sm btn-outline-primary me-1" data-action="edit" data-id="${escapeHtml(livre.id)}">
                    Modifier
                </button>
                <button type="button" class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${escapeHtml(livre.id)}">
                    Supprimer
                </button>
            </td>
        </tr>
    `).join("");
}

async function chargerLivres() {
    try {
        const response = await fetch(API_URL, {
            headers: { Accept: "application/json" }
        });

        if (!response.ok) {
            afficherMessage("danger", `Erreur lors du chargement des livres (statut ${response.status}).`);
            return;
        }

        const result = await response.json();
        livresCache = Array.isArray(result.data) ? result.data : [];
        afficherTableau(livresCache);
    } catch (error) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger py-4">
                    Impossible de contacter l'API. Vérifiez que Laravel tourne et que CORS est configuré.
                </td>
            </tr>
        `;
        afficherMessage("danger", "Connexion à l'API impossible (vérifiez le serveur Laravel et CORS).");
    }
}

function preparerModification(id) {
    const livre = livresCache.find((item) => item.id === id);
    if (!livre) return;

    livreIdInput.value = livre.id;
    titreInput.value = livre.titre;
    auteurInput.value = livre.auteur;
    prixInput.value = livre.prix;
    quantiteInput.value = livre.quantite;

    formTitle.textContent = `Modifier le livre #${livre.id}`;
    btnSubmit.textContent = "Enregistrer";
    btnCancel.classList.remove("d-none");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function supprimerLivre(id) {
    const livre = livresCache.find((item) => item.id === id);
    const nomLivre = livre ? `"${livre.titre}"` : `#${id}`;

    if (!confirm(`Voulez-vous vraiment supprimer le livre ${nomLivre} ?`)) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: { Accept: "application/json" }
        });

        const data = await response.json();

        if (!response.ok) {
            afficherMessage("danger", extraireErreurs(data));
            return;
        }

        if (Number(livreIdInput.value) === id) {
            reinitialiserFormulaire();
        }

        afficherMessage("success", escapeHtml(data.message || "Livre supprimé avec succès."));
        await chargerLivres();
    } catch (error) {
        afficherMessage("danger", "Erreur réseau pendant la suppression.");
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = livreIdInput.value.trim();
    const isEdit = id !== "";

    const payload = {
        titre: titreInput.value.trim(),
        auteur: auteurInput.value.trim(),
        prix: prixInput.value.trim(),
        quantite: quantiteInput.value.trim()
    };

    const url = isEdit ? `${API_URL}/${id}` : API_URL;
    const method = isEdit ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (!response.ok) {
            afficherMessage("danger", extraireErreurs(data));
            return;
        }

        const msg = isEdit ? "Livre modifié avec succès." : "Livre ajouté avec succès.";
        reinitialiserFormulaire();
        afficherMessage("success", msg);
        await chargerLivres();
    } catch (error) {
        afficherMessage("danger", "Erreur réseau : impossible d'envoyer les données à l'API.");
    }
});

tableBody.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);
    if (button.dataset.action === "edit") {
        preparerModification(id);
    } else if (button.dataset.action === "delete") {
        supprimerLivre(id);
    }
});

btnCancel.addEventListener("click", () => {
    reinitialiserFormulaire();
    alertBox.classList.add("d-none");
});

btnRefresh.addEventListener("click", () => {
    chargerLivres();
});

chargerLivres();