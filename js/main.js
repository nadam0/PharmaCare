$(document).ready(function () {
    $('.main-slider').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        infinite: true,
        speed: 500,
        fade: true,
        autoplay: true,
        prevArrow: '<button type="button" class="hero-arrow hero-prev" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>',
        nextArrow: '<button type="button" class="hero-arrow hero-next" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>'
    });
    $('.slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
        {
            breakpoint: 992,
            settings: {
                slidesToShow: 2
            }
        },
        {
            breakpoint: 576,
            settings: {
                slidesToShow: 1
            }
        }
    ]
});
$('.cold-slider').slick({
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        infinite: true,
        speed: 500,
        autoplay: true,
        autoplaySpeed: 3200,
        prevArrow: '<button type="button" class="cold-arrow cold-prev" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>',
        nextArrow: '<button type="button" class="cold-arrow cold-next" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>',
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 900,
                settings: {
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });

});


const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        toTop.classList.add("show");
    } else {
        toTop.classList.remove("show");
    }
});

toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});



const sideBtns = document.getElementById("sideBtns");

setTimeout(function () {
    sideBtns.classList.add("mini");
}, 4000);


const relatedBtn = document.getElementById("relatedBtn");
const relatedPanel = document.getElementById("relatedPanel");

function toggleRelated(e) {
    if (e) e.preventDefault();
    sideBtns.classList.toggle("open");
    relatedPanel.classList.toggle("open");
}

relatedBtn.addEventListener("click", toggleRelated);
document.addEventListener("click", function (e) {
    if (!relatedPanel.classList.contains("open")) return;

    if (!relatedPanel.contains(e.target) && !sideBtns.contains(e.target)) {
        toggleRelated();
    }
});


$(function () {
        $('.faq-question').on('click', function () {
            const item = $(this).closest('.faq-item');
            const answer = item.find('.faq-answer');
            const isOpen = item.hasClass('active');

            if (isOpen) {
                item.removeClass('active');
                $(this).attr('aria-expanded', 'false');
                answer.stop(true, true).slideUp(250);
            } else {
                item.addClass('active');
                $(this).attr('aria-expanded', 'true');
                answer.stop(true, true).slideDown(250);
            }
        });
    });



document.querySelectorAll(".buy-btn").forEach(function (a) {
    a.setAttribute("href", "shop.html");
});


$(document).ready(function () {

    $('.menu-toggle').on('click', function () {
        $('nav .downNav').toggleClass('open');
        $(this).find('i').toggleClass('fa-bars fa-xmark');
    });

    $('nav .downNav .links > ul > li > a').on('click', function (e) {
        var $li = $(this).parent();

        if ($(window).width() <= 750 && $li.children('.dropdown.two').length) {
            e.preventDefault();
            $li.toggleClass('open');
        }
    });

    $(window).on('resize', function () {
        if ($(window).width() > 750) {
            $('nav .downNav').removeClass('open');
            $('nav .downNav .links > ul > li').removeClass('open');
            $('.menu-toggle i').removeClass('fa-xmark').addClass('fa-bars');
        }
    });

});



(function () {
    const nav = document.querySelector('nav');
    const bar = document.querySelector('nav .downNav');
    if (!nav || !bar) return;

    function setStickyTop() {
        if (window.innerWidth <= 750) {
            nav.style.top = '0px';
        } else {
            nav.style.top = -(nav.offsetHeight - bar.offsetHeight) + 'px';
        }
    }

    function toggleShadow() {
        const limit = -parseFloat(nav.style.top) || 0;
        nav.classList.toggle('stuck', window.scrollY > limit + 1);
    }

    setStickyTop();
    toggleShadow();

    window.addEventListener('load', () => { setStickyTop(); toggleShadow(); });
    window.addEventListener('resize', () => { setStickyTop(); toggleShadow(); });
    window.addEventListener('scroll', toggleShadow);
})();