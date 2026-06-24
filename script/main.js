$('#packageCarousel').owlCarousel({
    loop: true,
    margin: 25,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 4000,
    responsive: {
        0: {
            items: 1
        },
        576: {
            items: 1
        },
        768: {
            items: 2
        },
        1200: {
            items: 3
        }
    }
});

document.querySelectorAll('.destination-btn').forEach(btn => {

    btn.addEventListener('click', function () {

        document.getElementById('modalTitle').innerText =
            this.dataset.title;

        document.getElementById('modalImage').src =
            this.dataset.image;

        document.getElementById('modalDescription').innerText =
            this.dataset.description;
    });

});