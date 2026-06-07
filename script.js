// BetterList Marketplace script

// Predefined categories
const categories = [
  { id: 'for-sale', name: 'For Sale' },
  { id: 'housing', name: 'Housing' },
  { id: 'jobs', name: 'Jobs' },
  { id: 'services', name: 'Services' },
  { id: 'gigs', name: 'Gigs' },
  { id: 'vehicles', name: 'Vehicles' },
  { id: 'free-stuff', name: 'Free Stuff' },
];

// Default demo listings if none exist in localStorage
const demoListings = [
  {
    id: 1,
    title: 'Vintage Bike',
    price: 120,
    category: 'for-sale',
    city: 'Tulsa',
    description: 'A reliable vintage bicycle in great condition.',
    verified: true,
  },
  {
    id: 2,
    title: 'Studio Apartment',
    price: 700,
    category: 'housing',
    city: 'Austin',
    description: 'Cozy studio apartment near downtown.',
    verified: false,
  },
  {
    id: 3,
    title: 'Part-Time Graphic Designer',
    price: 25,
    category: 'jobs',
    city: 'Seattle',
    description: 'Looking for a part-time graphic designer for a startup.',
    verified: true,
  },
  {
    id: 4,
    title: 'Lawn Mowing Service',
    price: 30,
    category: 'services',
    city: 'Tulsa',
    description: 'Affordable lawn mowing service available weekly.',
    verified: false,
  },
  {
    id: 5,
    title: 'Photography Gig',
    price: 150,
    category: 'gigs',
    city: 'Chicago',
    description: 'Need a photographer for a small event.',
    verified: true,
  },
  {
    id: 6,
    title: 'Used Sedan',
    price: 4500,
    category: 'vehicles',
    city: 'Tulsa',
    description: '2010 sedan with low mileage and clean title.',
    verified: true,
  },
  {
    id: 7,
    title: 'Free Couch',
    price: 0,
    category: 'free-stuff',
    city: 'Denver',
    description: 'Used couch in decent shape. Must pick up.',
    verified: false,
  },
];

// Get references to DOM elements
const categoriesNav = document.getElementById('categoriesNav');
const listingsContainer = document.getElementById('listingsContainer');
const searchInput = document.getElementById('searchInput');
const cityFilter = document.getElementById('cityFilter');
const postListingBtn = document.getElementById('postListingBtn');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');
const postModal = document.getElementById('postModal');
const closePostModal = document.getElementById('closePostModal');
const postForm = document.getElementById('postForm');
const categorySelect = document.getElementById('category');

let listings = [];
let activeCategory = '';

// Load initial data
function loadListings() {
  const stored = localStorage.getItem('betterlist_listings');
  if (stored) {
    listings = JSON.parse(stored);
  } else {
    listings = demoListings;
  }
}

function saveListings() {
  localStorage.setItem('betterlist_listings', JSON.stringify(listings));
}

// Render categories nav and select options
function renderCategories() {
  // nav items
  categoriesNav.innerHTML = '';
  categories.forEach((cat) => {
    const item = document.createElement('div');
    item.className = 'category-item' + (activeCategory === cat.id ? ' active' : '');
    item.textContent = cat.name;
    item.dataset.id = cat.id;
    item.addEventListener('click', () => {
      if (activeCategory === cat.id) {
        activeCategory = '';
      } else {
        activeCategory = cat.id;
      }
      renderCategories();
      renderListings();
    });
    categoriesNav.appendChild(item);
  });

  // select options for posting
  categorySelect.innerHTML = '';
  categories.forEach((cat) => {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = cat.name;
    categorySelect.appendChild(opt);
  });
}

// Render city filter options
function renderCityOptions() {
  const cities = [...new Set(listings.map((l) => l.city))];
  cityFilter.innerHTML = '<option value="">All Cities</option>';
  cities.forEach((city) => {
    const opt = document.createElement('option');
    opt.value = city;
    opt.textContent = city;
    cityFilter.appendChild(opt);
  });
}

// Render listings
function renderListings() {
  listingsContainer.innerHTML = '';
  const query = searchInput.value.trim().toLowerCase();
  const city = cityFilter.value;
  listings
    .filter((listing) => {
      const matchesCategory = activeCategory ? listing.category === activeCategory : true;
      const matchesSearch = listing.title.toLowerCase().includes(query) || listing.description.toLowerCase().includes(query);
      const matchesCity = city ? listing.city === city : true;
      return matchesCategory && matchesSearch && matchesCity;
    })
    .forEach((listing) => {
      const card = document.createElement('div');
      card.className = 'listing-card';
      card.addEventListener('click', () => openListingModal(listing));
      const title = document.createElement('h3');
      title.textContent = listing.title;
      const price = document.createElement('div');
      price.className = 'price';
      price.textContent = listing.price > 0 ? `$${listing.price}` : 'Free';
      const metadata = document.createElement('div');
      metadata.className = 'metadata';
      metadata.textContent = `${getCategoryName(listing.category)} · ${listing.city}`;
      // Verified badge
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = listing.verified ? 'Verified' : '';
      if (!listing.verified) {
        badge.style.display = 'none';
      }
      title.appendChild(badge);
      card.appendChild(title);
      card.appendChild(price);
      card.appendChild(metadata);
      listingsContainer.appendChild(card);
    });
}

function getCategoryName(id) {
  const found = categories.find((c) => c.id === id);
  return found ? found.name : '';
}

// Open listing modal
function openListingModal(listing) {
  modalBody.innerHTML = '';
  const header = document.createElement('h2');
  header.textContent = listing.title;
  const price = document.createElement('p');
  price.innerHTML = `<strong>Price:</strong> ${listing.price > 0 ? `$${listing.price}` : 'Free'}`;
  const category = document.createElement('p');
  category.innerHTML = `<strong>Category:</strong> ${getCategoryName(listing.category)}`;
  const city = document.createElement('p');
  city.innerHTML = `<strong>City:</strong> ${listing.city}`;
  const description = document.createElement('p');
  description.innerHTML = `<strong>Description:</strong> ${listing.description}`;
  const verified = document.createElement('p');
  verified.innerHTML = `<strong>Status:</strong> ${listing.verified ? 'Verified Seller' : 'Unverified'}`;

  modalBody.appendChild(header);
  modalBody.appendChild(price);
  modalBody.appendChild(category);
  modalBody.appendChild(city);
  modalBody.appendChild(description);
  modalBody.appendChild(verified);

  modal.classList.remove('hidden');
}

// Close modals
closeModal.addEventListener('click', () => {
  modal.classList.add('hidden');
});
closePostModal.addEventListener('click', () => {
  postModal.classList.add('hidden');
});

// Post listing button
postListingBtn.addEventListener('click', () => {
  postModal.classList.remove('hidden');
});

// Form submission
postForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(postForm);
  const newListing = {
    id: Date.now(),
    title: formData.get('title').trim(),
    price: parseFloat(formData.get('price')),
    category: formData.get('category'),
    city: formData.get('city').trim(),
    description: formData.get('description').trim(),
    verified: Math.random() < 0.5, // random verification for demo
  };
  listings.push(newListing);
  saveListings();
  renderCityOptions();
  renderListings();
  postForm.reset();
  postModal.classList.add('hidden');
});

// Event listeners for filters
searchInput.addEventListener('input', renderListings);
cityFilter.addEventListener('change', renderListings);

// Initialize the app
loadListings();
renderCategories();
renderCityOptions();
renderListings();
