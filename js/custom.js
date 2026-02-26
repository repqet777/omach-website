/* HTML document is loaded. DOM is ready.
-------------------------------------------*/
$(function(){

    /* start typed element */
    //http://stackoverflow.com/questions/24874797/select-div-title-text-and-make-array-with-jquery
    var subElementArray = $.map($('.sub-element'), function(el) { return $(el).text(); });    
    $(".element").typed({
        strings: subElementArray,
        typeSpeed: 30,
        contentType: 'html',
        showCursor: false,
        loop: true,
        loopCount: true,
    });
    /* end typed element */

    /* Smooth scroll and Scroll spy (https://github.com/ChrisWojcik/single-page-nav)    
    ---------------------------------------------------------------------------------*/ 
    $('.templatemo-nav').singlePageNav({
        offset: $(".templatemo-nav").height(),
        filter: ':not(.external)',
        updateHash: false
    });

    /* start navigation top js */
    $(window).scroll(function(){
        if($(this).scrollTop()>58){
            $(".templatemo-nav").addClass("sticky");
        }
        else{
            $(".templatemo-nav").removeClass("sticky");
        }
    });
    
    /* Hide mobile menu after clicking on a link
    -----------------------------------------------*/
    $('.navbar-collapse a').click(function(){
        $(".navbar-collapse").collapse('hide');
    });
    /* end navigation top js */

    $('body').bind('touchstart', function() {});

    /* wow
    -----------------*/
    new WOW().init();

    /* 首页双图自动轮播：无手动控制，慢速融合切换 */
    (function() {
        var slides = document.querySelectorAll('.hero-slide');
        if (slides.length < 2) return;
        /* 预加载第二张图，避免切换时才加载导致不显示 */
        var img2 = new Image();
        img2.src = 'images/hero2.png';
        var current = 0;
        setInterval(function() {
            slides[current].classList.remove('hero-slide-active');
            current = (current + 1) % slides.length;
            slides[current].classList.add('hero-slide-active');
        }, 6000);
    })();

    /* music track 左右滑动 */
    var $track = $('#musicTrack');
    if ($track.length) {
        var cardWidth = $track.hasClass('music-track-full') ? 244 : 176;
        $('.music-scroll-next').on('click', function() {
            $track.animate({ scrollLeft: '+=' + (cardWidth * 4) }, 300);
        });
        $('.music-scroll-prev').on('click', function() {
            $track.animate({ scrollLeft: '-=' + (cardWidth * 4) }, 300);
        });
    }

    /* 联系表单：暂无后端，阻止默认提交 */
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        if (window.OMACH_LANG && document.body.classList.contains('lang-en')) {
            alert('Form is for template only. Please email olala@foxmail.com for now.');
        } else {
            alert('表单仅为模版展示，暂无后端。请直接发邮件至 olala@foxmail.com。');
        }
    });

    /* 语言切换后重新初始化首页打字机 */
    $(document).on('omach:lang', function(e) {
        var lang = e.detail && e.detail.lang;
        if (!lang || !window.OMACH_LANG || !OMACH_LANG[lang] || !OMACH_LANG[lang].hero) return;
        var L = OMACH_LANG[lang].hero;
        var $el = $('.element');
        if (!$el.length) return;
        $el.empty();
        $el.append($('<div class="sub-element">').text(L.line1));
        $el.append($('<div class="sub-element">').text(L.line2));
        $el.append($('<div class="sub-element">').text(L.line3));
        var arr = [L.line1, L.line2, L.line3];
        $el.typed({ strings: arr, typeSpeed: 30, contentType: 'html', showCursor: false, loop: true, loopCount: true });
    });
});

/* start preloader */
$(window).load(function(){
	$('.preloader').fadeOut(1000); // set duration in brackets    
});
/* end preloader */
