const images = [
    {
        src : "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg?w=768",
        title : "A view of a city",
        tag : "Landscape"
    },
    {
        src : "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg?w=768",
        title : "Autumn Forest Foliage",
        tag : "Nature"
    },
    {
        src : "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg?w=768",
        title : "Wooden Forest Footbridge",
        tag : "Nature"
    },
    {
        src : "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg?w=768",
        title : "Dachshund in Autumn Leaves</h3>",
        tag : "Animals"
    },
    {
        src : "https://images.pexels.com/photos/40611619/pexels-photo-40611619.jpeg",
        title : "Vibrant Street Market",
        tag : "Travel"
    },
    {
        src : "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg?w=768",
        title : "Christmas Market Carousel",
        tag : "Holiday"
    },
    {
        src : "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg?w=768",
        title : "Rustic Red Barn Window",
        tag : "Architecture"
    },
    {
        src : "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg?w=768",
        title : "Bee on Lavender Blooms",
        tag : "Wildlife"
    },
    {
        src : "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg?w=768",
        title : "Aerial Marshland Patterns",
        tag : "Landscape"
    },
    {
        src : "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg?w=768",
        title : "Rain-Kissed Red Apples",
        tag : "Nature"
    }
]

console.log(images)
document.querySelector(".filter-container").innerHTML = `
    <article class="card">
    <img
        src = "${images[0].src}"
        alt = "A view of a city"
        />
        <h3 class="card-title">${images[0].title}</h3>
        <span class="card-tag">${images[0].tag}</span>
    </article>


`