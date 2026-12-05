const categoryContainer = document.querySelector(".Category-Cards");
// const API = "https://limra-sales-and-services.onrender.com/api/services";
const API = "https://dummyjson.com/products";
const fetchCategory = async (req, res) => {
  try {
    const response = await fetch(API);
    const result = await response.json();
    // console.log(result)
    const products = result.products;
    // console.log(products)
    const cards = products
      .map((p) => {
        return `
<div key=${p.id} class="Category-Card" style="  background-image: url('${p.thumbnail}')">
<div class="badge">${p.brand}</div>
<div class="categoryINfo">
<h5>${p.category}</h5>
<h2>${p.title}</h2>
<P>${p.tags}</P>
</div>
<div class="explorCategory"><h6>Explor Category</h6><i class="fa-solid fa-bullseye"></i></div>
</div>
`;
      })
      .join("");
    categoryContainer.innerHTML = cards;
  } catch (err) {
    console.log(err);
  }
};

fetchCategory();
