import {
  attr,
  copyURL,
  scrollReset,
  updaterFooterYear,
  checkRunProp,
  checkContainer,
} from './utilities';
import { accordion } from './interactions/accordion';
import { banner } from './interactions/banner';
import { countUp } from './interactions/count-up';
import { load } from './interactions/load';
import { marquee } from './interactions/marquee';
import { scrollIn } from './interactions/scroll-in';
import { scrolling } from './interactions/scrolling';
import { slider } from './interactions/slider';
import { tabs } from './interactions/tabs';

document.addEventListener('DOMContentLoaded', function () {
  // Comment out for production
  console.log('Local Script');

  //////////////////////////////
  //Global Variables

  //////////////////////////////
  //Control Functions on page load
  const gsapInit = function () {
    //first interactions
    // lenis = initLenis();
    //match media interactions
    let mm = gsap.matchMedia();
    mm.add(
      {
        screen: '(width > 0px)', //required for the callback to run regardless.
        reduceMotion: '(prefers-reduced-motion: reduce)',
        highContrast: '(prefers-contrast: more)',
        noHover: '(hover: none)',
      },
      (gsapContext) => {
        let { reduceMotion, highContrast, noHover } = gsapContext.conditions;
        //functional interactions with conditional properties.
        load(reduceMotion);
        //conditional interactions (if reduce motion is off)
        if (!reduceMotion) {
          // scrollIn();
          countUp();
          scrolling();
        }
      }
    );
    //other interactions
    marquee();
    slider();
    tabs();
    accordion();
    banner();
  };
  gsapInit();

  //utilities
  copyURL();
  scrollReset();
  updaterFooterYear();
});
