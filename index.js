'use strict';

import Slide from './release/touchSlideCN.0603fc35.js';

const mediaQuery = window.matchMedia('(width >= 992px)');

mediaQuery.addEventListener('change', () => {
    if (mediaQuery.matches) {
        mySlide.reNumberSlideShow(4);
    } else {
        mySlide.reNumberSlideShow(3)
    }
})

const mySlide = new Slide('sliderExample', {
    numberSlideShow: 3,
    overDragPercent: 20
});

const optionDefault = {
    numberSlideShow: 3,
    overDragPercent: 10,
    itemPaddingRight: 10
}

document.querySelector('#next').addEventListener('click', mySlide.next.bind(mySlide)) // return value to known Slide reached the edge
document.querySelector('#prev').addEventListener('click', mySlide.prev.bind(mySlide)) // return value to known Slide reached the edge
