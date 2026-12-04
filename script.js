const categoryContainer = document.querySelector(".Category-Cards");
const API = "https://limra-sales-and-services.onrender.com/api/services";
const fetchCategory = async (req, res) => {
  try {
    const response = await fetch(API);
    const result = await response.json();
   const cards =  result.map((p) => {
      return `
<div key=${p.id}>
<h1>${title}</h1>
</div>
`;
    });
    categoryContainer.innerHTML = cards
  } catch (err) {
    console.log(err);
  }
};

fetchCategory();