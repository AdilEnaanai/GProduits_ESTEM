


const productList = document.querySelector("#productTableBody");

document.querySelector("#openModal").addEventListener("click", ()=> {
    document.querySelector("#productForm").style.display = "block";
});

document.querySelector("#cancelButton").addEventListener("click", ()=> {
    document.querySelector("#productForm").style.display = "none";
});

document.querySelector("#submitButton").addEventListener("click", (e)=> {
    e.preventDefault();
    const formData = new FormData(document.querySelector("#form"));
    const product = Object.fromEntries(formData.entries());
    
    addProductToTable(product);




    document.querySelector("#productForm").style.display = "none";  
    //Enregistrer le produit dans le localStorage
    localStorage.setItem(product.id, JSON.stringify(product));
    //Vider le formulaire après l'ajout du produit
    document.querySelector("#form").reset()
})

window.addEventListener("load", ()=> {
    //Récupérer les produits du localStorage et les afficher dans le tableau
    for (let i = 0; i < localStorage.length; i++) {
        const idProd = localStorage.key(i);
        const product = JSON.parse(localStorage.getItem(idProd));
        addProductToTable(product);
    }
});

addProductToTable = (product) => {   
    //Créer une nouvelle ligne
    // ----------------------------------------------------------------------
    const newRow = document.createElement("tr");
    //Créer les cellules pour chaque propriété du produit
    // ----------------------------------------------------------------------
    const idCell = document.createElement("td");
    idCell.textContent = product.id;
    // ----------------------------------------------------------------------
    const designationCell = document.createElement("td");
    designationCell.textContent = product.designation;
    // ----------------------------------------------------------------------
    const priceCell = document.createElement("td");
    priceCell.textContent = product.prix;
    // ----------------------------------------------------------------------
    const quantityCell = document.createElement("td");
    quantityCell.textContent = product.quantite;
    // ----------------------------------------------------------------------
    const actionsCell = document.createElement("td");
    const deleteImg = document.createElement("img");
    deleteImg.src = "images/delete.png";
    deleteImg.setAttribute("class", "btn_delete");
    deleteImg.addEventListener("click", ()=> {
        newRow.remove();
        //Supprimer le produit du localStorage
        localStorage.removeItem(product.id);
    });
    actionsCell.appendChild(deleteImg);
    // ----------------------------------------------------------------------
    newRow.appendChild(idCell);
    newRow.appendChild(designationCell);
    newRow.appendChild(priceCell);
    newRow.appendChild(quantityCell);
    newRow.appendChild(actionsCell);
    // ----------------------------------------------------------------------
    productList.appendChild(newRow);
}