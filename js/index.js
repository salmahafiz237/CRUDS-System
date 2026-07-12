// cruds operation 

// C => Creation
// R => reterive | read
// U => Update
// D => Delete
// S => Search


var productName = document.getElementById("productName");
var productImage = document.getElementById("productImage");
var productDescription = document.getElementById("productDescription");
var productCategory = document.getElementById("productCategory");
var productPrice = document.getElementById("productPrice");
var rowData = document.getElementById("rowData");
var update = document.getElementById("updateBtn");
var addBtn = document.getElementById("addBtn");

var productList =JSON.parse(localStorage.getItem("products")) || [];
// global variable
displayAllProducts();

// ================ Creation ================
function addNewProduct(){

    var newProduct = {
            name : productName.value,
            image: productImage.files[0] ? `images/${productImage.files[0].name}` : "images/p-1.jpg",
            category : productCategory.value,
            description : productDescription.value,
            price : +productPrice.value,
        }
    
    productList.push(newProduct);
    localStorage.setItem('products', JSON.stringify(productList));
    displayAllProducts();
    clearForm();
    // console.log(productList);
}

// ==============clear============
function clearForm(){
    // console.log("clearForm");
    productName.value = "" ;
    productImage.value = "" ;
    productCategory.value = "" ;
    productDescription.value = "" ;
    productPrice.value = "" ;
}

// =========display data =============
function displayAllProducts(){
    var box ="";
    for(var i=0; i < productList.length; i++ ){
        box +=    `
        <div class="col-md-4">
            <div class="card mb-4 mt-2">
                <img src="${productList[i].image}" class="card-img-top" style="height: 155px;" alt="${productList[i].name}">
                <div class="card-body">
                    <h5 class="card-title">Name : ${productList[i].name}</h5>
                    <h5>Price : ${productList[i].price}</h5>
                    <h5>Category : ${productList[i].category}</h5>
                    <p>Description : ${productList[i].description}</p>
                    <button href="#" class="btn btn-outline-danger w-100" onclick="deleteThisProduct(${i})" >Delete</button>
                    <button href="#" class="btn btn-outline-warning w-100 mt-3" onclick="fillInputWithData(${i})" >Update</button>
                </div>
            </div>
        </div>
    `
    }
    rowData.innerHTML = box;

}

//================Delete function===============
function deleteThisProduct(index){
    productList.splice(index, 1);
    localStorage.setItem('products', JSON.stringify(productList));
    displayAllProducts();
}

var globalIndex;
//============= fill Input With Data ===============
function fillInputWithData(index){
    globalIndex = index;
    productName.value = productList[index].name;
    productCategory.value = productList[index].category;
    productDescription.value = productList[index].description;
    productPrice.value = productList[index].price;
    // productImage.value = productList[index].image;
    
    addBtn.classList.add('d-none');
    update.classList.remove('d-none');
}

// ================== Update ==================
function updateThisItem(){
    var newProduct = {
        name : productName.value,
        image: productImage.files[0] ? `images/${productImage.files[0].name}` : "images/p-1.jpg",
        category : productCategory.value,
        description : productDescription.value,
        price : +productPrice.value,
    }
    productList[globalIndex] = newProduct;
    localStorage.setItem('products', JSON.stringify(productList));
    displayAllProducts();
    clearForm();
    addBtn.classList.remove('d-none');
    update.classList.add('d-none');
}

//================== search =================
function searchByName(element){
    var box = ''
    for(var i=0; i < productList.length; i++){
        if(productList[i].name.toLowerCase().includes(element.value.toLowerCase()) ){
            box +=    `
                <div class="col-md-4">
                    <div class="card mb-4 mt-2">
                        <img src="${productList[i].image}" class="card-img-top" style="height: 155px;" alt="${productList[i].name}">
                        <div class="card-body">
                            <h5 class="card-title">Name : ${productList[i].name}</h5>
                            <h5>Price : ${productList[i].price}</h5>
                            <h5>Category : ${productList[i].category}</h5>
                            <p>Description : ${productList[i].description}</p>
                            <button href="#" class="btn btn-outline-danger w-100" onclick="deleteThisProduct(${i})" >Delete</button>
                            <button href="#" class="btn btn-outline-warning w-100 mt-3" onclick="fillInputWithData(${i})" >Update</button>
                        </div>
                    </div>
                </div>
            `
        }
    }
    rowData.innerHTML = box;
}
