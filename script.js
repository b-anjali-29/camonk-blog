// ======== Initialize Blogs ========
let blogs = [];

// ======== Load blogs from db.json ========
async function loadBlogs() {
  try {
    const res = await fetch('db.json'); // Load fake API
    const data = await res.json();
    blogs = data.blogs;
    displayBlogs();
  } catch (error) {
    console.error('Error loading blogs:', error);
    const blogList = document.getElementById('blog-list');
    blogList.innerHTML = '<p class="text-red-500">Failed to load blogs.</p>';
  }
}

// ======== Display blogs on page ========
function displayBlogs() {
  const blogList = document.getElementById('blog-list');
  blogList.innerHTML = ''; // Clear previous blogs

  blogs.forEach(blog => {
    const blogCard = document.createElement('div');
    blogCard.className = 'bg-white p-4 rounded shadow hover:shadow-lg transition duration-300';

    blogCard.innerHTML = `
      <img src="${blog.coverImage}" alt="${blog.title}" class="w-full h-48 object-cover mb-2 rounded">
      <h3 class="font-bold text-xl mb-1">${blog.title}</h3>
      <p class="text-gray-600 mb-1">${blog.description}</p>
      <p class="text-sm text-gray-500">Category: ${blog.category.join(', ')}</p>
      <p class="mt-2">${blog.content}</p>
    `;

    blogList.appendChild(blogCard);
  });
}

// ======== Handle Add New Blog Form ========
const form = document.getElementById('blog-form');
form.addEventListener('submit', e => {
  e.preventDefault();

  const newBlog = {
    id: blogs.length + 1,
    title: form.title.value,
    category: form.category.value.split(',').map(c => c.trim()),
    description: form.description.value,
    coverImage: form.coverImage.value,
    content: form.content.value
  };

  blogs.push(newBlog);      // Add blog to list
  displayBlogs();            // Refresh display
  form.reset();              // Clear form
});
  
// ======== Initialize ========
loadBlogs();
