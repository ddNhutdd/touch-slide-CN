```html
<div class="sliderCN" id="sliderExample">
    <div class="sliderContentCN">
        <div class="sliderItemCN" data-slide="0">
            <div class="card">
                card1
            </div>
        </div>
        <div class="sliderItemCN" data-slide="1">
            <div class="card">
                card2
            </div>
        </div>
        <div class="sliderItemCN" data-slide="2">
            <div class="card">
                card3
            </div>
        </div>
        <div class="sliderItemCN" data-slide="3">
            <div class="card">
                <a style="width: 20px; background: aqua; " href="#">
                    test link
                </a>
            </div>
        </div>
        <div class="sliderItemCN" data-slide="4">
            <div class="card">
                <a style="width: 20px; background: aqua; " href="#">
                    test link
                </a>s
            </div>
        </div>
        <div class="sliderItemCN" data-slide="5">
            <div class="card">
                card6
            </div>
        </div>
        <div class="sliderItemCN" data-slide="6">
            <div class="card">
                card7
            </div>
        </div>
        <div class="sliderItemCN" data-slide="7">
            <div class="card">
                card8
            </div>
        </div>
        <div class="sliderItemCN" data-slide="8">
            <div class="card">
                card9
            </div>
        </div>
        <div class="sliderItemCN" data-slide="9">
            <div class="card">
                card10
            </div>
        </div>
    </div>
    <div class="sliderNavigatorCN">
        <div class="sliderDotCN"></div>
    </div>
</div>
```

```javascript
    optionDefault = {
        numberSlideShow: 3,
        overDragPercent: 10,
        itemPaddingRight: 10
}
```

```javascript
'use strict';
import slide from './release/touchSlideCN.js';

const mediaQuery = window.matchMedia('(width >= 992px)');

mediaQuery.addEventListener('change', () => {
    if (mediaQuery.matches) {
        mySlide.reNumberSlideShow(4);
    } else {
        mySlide.reNumberSlideShow(3)
    }
})

const mySlide = new slide('sliderExample', {
    numberSlideShow: 3,
    overDragPercent: 20
});

document.querySelector('#next').addEventListener('click', mySlide.next.bind(mySlide))
document.querySelector('#prev').addEventListener('click', mySlide.prev.bind(mySlide))
mySlide.next(); // return value to known Slide reached the edge
mySlide.prev(); // return value to known Slide reached the edge
mySlide.reNumberSlideShow(5);
```
git add .

git commit -m "add file"

git push