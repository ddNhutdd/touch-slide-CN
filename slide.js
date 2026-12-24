'use strict';

export default class TouchSlideCN {
    #numberSlideShow = 0;
    #rootElement = '';
    #rootId = ''
    #slideNavigator = null;
    #currentSlide = 0;
    #itemPaddingRight = 0;
    #moveMax = 0
    #moveMin = 0;
    #isPointerDown = false;
    #startX = 0;
    #isDisableLink = false;
    #slideItemWidth = 0;
    #overDragPercent = 0;
    #currentStylePercent = 0;
    #classNameConstant = {
        slideItem: '.sliderItemCN',
        slideNavigator: '.sliderNavigatorCN',
        slideDot: '.sliderDotCN',
        slider: '.sliderItemCN',
    }
    #classNameConstantWithoutDot = {
        slideItem: 'sliderItemCN',
        slideNavigator: 'sliderNavigatorCN',
        slideDot: 'sliderDotCN',
        slider: 'sliderItemCN',
    }

    #optionDefault = {
        numberSlideShow: 3,
        overDragPercent: 10,
        itemPaddingRight: 10
    }

    constructor(target, userOption) {
        const newOption = {
            ...this.#optionDefault,
            ...userOption
        }

        this.#numberSlideShow = newOption.numberSlideShow;
        this.#rootElement = document.getElementById(target);
        this.#rootId = target;
        this.#slideNavigator = (this.#rootElement).querySelector(this.#classNameConstant.slideNavigator);
        this.#itemPaddingRight = newOption.itemPaddingRight;
        this.#overDragPercent = newOption.overDragPercent;
        const countSlide = this.#countSlides();
        this.#moveMax = countSlide - this.#numberSlideShow;

        this.#drawSlide();
        this.#bindEvents();
    }

    #countSlides() {
        const slides = this.#rootElement.querySelectorAll(this.#classNameConstant.slideItem);
        return slides.length;
    }

    #drawSlide() {
        const listItem = this.#rootElement.querySelectorAll(this.#classNameConstant.slideItem);
        const widthPercent = 100 / this.#numberSlideShow;
        listItem.forEach(item => {
            item.style.flex = `0 0 ${widthPercent}%`;
            item.style.paddingRight = `${this.#itemPaddingRight}px`;
        });

        this.#rootElement.style.marginRight= `-${this.#itemPaddingRight}px`;

        (this.#slideNavigator).innerHTML = '';

        for (let i = 0; i <= this.#moveMax; i++) {
            const div = document.createElement('div');
            div.classList.add(this.#classNameConstantWithoutDot.slideDot);
            div.dataset.dot = String(i);
            div.addEventListener('click', ()=>{
                this.#currentSlide = i;
                this.#moveSlide(i * -100);
                this.#activeDotNavigator();
            });
            (this.#slideNavigator).appendChild(div);
        }
        this.#activeDotNavigator();
    }

    #moveSlide(valueX) {
        const listItem = this.#rootElement.querySelectorAll(this.#classNameConstant.slideItem);
        listItem.forEach(item => {
            item.style.transform = `translateX(${valueX}%)`;
        })
    }

    #activeDotNavigator() {
        const listDot = this.#rootElement.querySelectorAll(this.#classNameConstant.slideDot);
        listDot.forEach(item => {
            if (item.dataset.dot.toString() === this.#currentSlide.toString()) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        })
    }

    #pointerDownHandler(event) {
        const slide = event.target.closest(`#${this.#rootId} ${this.#classNameConstant.slideItem}`);
        if (slide) {
            this.#removeCssAnimation();
            this.#isPointerDown = true;
            this.#startX = event.clientX;
            const slideItem = this.#rootElement.querySelector(this.#classNameConstant.slideItem);
            this.#currentStylePercent = this.#getCurrentPercentTranslate(slideItem.style.transform);
            this.#slideItemWidth = slideItem.getBoundingClientRect().width;
        }
        this.#isDisableLink = false;
    }

    #pointerMoveHandler(event) {
        if (this.#isPointerDown) {
            const distance =event.clientX - this.#startX;
            if (Math.abs(distance) > 5) {
                this.#isDisableLink = true;
            }
            let distancePercent = (distance / this.#slideItemWidth) * 100;
            distancePercent += this.#currentStylePercent;

            if (distancePercent > this.#overDragPercent) {
                distancePercent = this.#overDragPercent;
            }

            const maxMove = this.#moveMax * -100 - this.#overDragPercent;

            if (distancePercent < (maxMove)) {
                distancePercent = maxMove
            }

            this.#moveSlide(distancePercent);
            const snap = this.#snapPercentToStep(distancePercent);
            this.#currentSlide = snap / -100;
            this.#activeDotNavigator();
        }
    }

    #endDrag() {
        this.#isPointerDown = false;
        this.#enableCssAnimation();
        const slideItem = this.#rootElement.querySelector(this.#classNameConstant.slideItem);
        this.#currentStylePercent = this.#getCurrentPercentTranslate(slideItem.style.transform);
        const snap = this.#snapPercentToStep(this.#currentStylePercent);
        this.#moveSlide(snap);
        this.#currentSlide = snap / -100;
        this.#activeDotNavigator();
    }

    #documentClickHandler(event) {
        if (this.#isDisableLink) {
            const link = event.target.closest('a');
            if (link && this.#rootElement.contains(link)) {
                event.preventDefault();
            }
        }
    }

    #removeCssAnimation() {
        const listItem = this.#rootElement.querySelectorAll(this.#classNameConstant.slideItem);
        listItem.forEach(item => {
            item.style.transition = 'none';
        })
    }

    #enableCssAnimation() {
        const listItem = this.#rootElement.querySelectorAll(this.#classNameConstant.slideItem);
        listItem.forEach(item => {
            item.style.transition = '';
        })
    }

    #bindEvents() {
        document.addEventListener('pointerdown', this.#pointerDownHandler.bind(this));
        document.addEventListener('pointermove', this.#pointerMoveHandler.bind(this));
        document.addEventListener('pointerup', this.#endDrag.bind(this));
        document.addEventListener('pointercancel', this.#endDrag.bind(this));
        document.addEventListener('click', this.#documentClickHandler.bind(this));
    }

    #snapPercentToStep(value) {
        const steps = value / 100;
        const sign = Math.sign(steps);
        const abs = Math.abs(steps);
        const rounded = abs - Math.floor(abs) > 0.5
            ? Math.ceil(abs)
            : Math.floor(abs);
        return (sign * rounded || 0) * 100;
    }

    #getCurrentPercentTranslate(str) {
        if (!str) return 0;

        const openIndex = str.indexOf('(');
        const closeIndex = str.lastIndexOf(')');

        if (openIndex === -1 || closeIndex === -1 || closeIndex <= openIndex) {
            return 0;
        }

        const inner = str.slice(openIndex + 1, closeIndex).trim();
        const numericValue = parseFloat(inner);

        return Number.isNaN(numericValue) ? 0 : numericValue;
    }

    next() {
        this.#currentSlide += 1;
        if (this.#currentSlide > this.#moveMax) {
            this.#currentSlide = this.#moveMax;
        }
        this.#moveSlide(this.#currentSlide * -100);
        this.#activeDotNavigator();
        const result = {
            first: false,
            end: false
        }
        if (this.#currentSlide === this.#moveMax) {
            result.end = true;
        }
        return result;
    }

    prev() {
        this.#currentSlide -= 1;
        if (this.#currentSlide < 0) {
            this.#currentSlide = 0;
        }
        this.#moveSlide(this.#currentSlide * -100);
        this.#activeDotNavigator();
        const result = {
            first: false,
            end: false
        }
        if (this.#currentSlide === 0) {
            result.first = true;
        }
        return result;
    }

    reNumberSlideShow(number) {
        this.#numberSlideShow = number;
        this.#moveMax = (this.#countSlides()) - this.#numberSlideShow;

        const countSlide = this.#countSlides();
        this.#moveMax = countSlide - this.#numberSlideShow;

        if (this.#currentSlide > this.#moveMax) {
            this.#currentSlide = this.#moveMax;
        }

        this.#drawSlide();
        this.#moveSlide(this.#currentSlide * -100);
    }
}