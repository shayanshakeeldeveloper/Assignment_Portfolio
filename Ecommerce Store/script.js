let apiUrl = 'https://fakestoreapi.com/products';
let totalPrice = 0;

let modal = document.getElementById('details-modal');
let modalBody = document.getElementById('modal-body');
let closeModalBtn = document.getElementById('close-modal-btn');

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// 1. Fetching all products
fetch(apiUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(products => {
        let container = document.getElementById('products-container');
        container.innerHTML = ''; // Loading text ko remove karega

        products.forEach(product => {
            let card = document.createElement('div');
            card.className = 'product-card';

            let img = document.createElement('img');
            img.src = product.image;

            let title = document.createElement('h4');
            title.innerText = product.title.substring(0, 15) + '...';

            let price = document.createElement('p');
            price.innerText = '$' + product.price;

            // Add to Cart Button
            let cartButton = document.createElement('button');
            cartButton.className = 'btn';
            cartButton.innerText = 'Add to Cart';

            cartButton.addEventListener('click', () => {
                let cartList = document.getElementById('cart-list');
                let listItem = document.createElement('li');
                listItem.innerText = product.title.substring(0, 15) + ' - $' + product.price;
                cartList.appendChild(listItem);

                totalPrice = totalPrice + product.price;
                let totalSpan = document.getElementById('total-price');
                totalSpan.innerText = totalPrice.toFixed(2);
            });

            // View Details Button
            let detailsButton = document.createElement('button');
            detailsButton.className = 'btn';
            detailsButton.innerText = 'View Details';

            detailsButton.addEventListener('click', () => {
                modal.style.display = 'block';
                modalBody.innerHTML = 'Loading product details...';

                let singleProductUrl = 'https://fakestoreapi.com/products/' + product.id;

                fetch(singleProductUrl)
                    .then(response => response.json())
                    .then(item => {
                        modalBody.innerHTML = `
                            <img src="${item.image}">
                            <h3>${item.title}</h3>
                            <p><strong>Category:</strong> ${item.category}</p>
                            <p><strong>Price:</strong> $${item.price}</p>
                            <p><strong>Description:</strong> ${item.description}</p>
                        `;
                    })
                    .catch(error => {
                        modalBody.innerHTML = 'Failed to load product details.';
                    });
            });

            card.appendChild(img);
            card.appendChild(title);
            card.appendChild(price);
            card.appendChild(cartButton);
            card.appendChild(detailsButton);

            container.appendChild(card);
        });
    })
    .catch(error => {
        // Jab Internet na ho ya API block ho toh yahan error show hoga
        console.log('Error aa gaya:', error);
        let container = document.getElementById('products-container');
        container.innerHTML = '<p style="color:red;">Error: Unable to fetch products from API. Please check your internet connection.</p>';
    });