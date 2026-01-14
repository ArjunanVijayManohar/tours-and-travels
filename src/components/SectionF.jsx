const SectionF = () => {
  const counters = document.querySelectorAll(".counter");
  let scrollStarted = false;

  document.addEventListener('scroll', scrollPage);
  
  function scrollPage() {
      const scrollPos = window.scrollY;
      
    if ((scrollPos > 1360 && scrollPos < 1980) && !scrollStarted) {
      countUp();
      scrollStarted = true;
    } else if ((scrollPos < 1360 || scrollPos > 1980) && scrollStarted) {
      reset();
      scrollStarted = false;
    }    
  }

  function countUp() {
    counters.forEach((counter) => {
      counter.innerText = "0";

      const updateCounter = () => {
        // Get count target
        const target = +counter.getAttribute("data-target");
        // Get current counter value
        const c = +counter.innerText;
        // Create an increment
        const increment = target / 100;

        if (c < target) {
          counter.innerText = `${Math.ceil(c + increment)}`;

          setTimeout(updateCounter, 75);
        } else {
          counter.innerText = target;
        }
      };
      updateCounter();      
    });
  }

  function reset() {
    counters.forEach((counter) => (counter.innerHTML = "0"));
  }
  

  return (
    <section class="stats">
      <div>
        <span class="counter" data-target="500">
          0
        </span>
        {scrollStarted && <span>+</span>}
        {/* { <span>+</span>} */}
        <h4>Happy Customers</h4>
      </div>
      <div>
        <span class="counter" data-target="50">
          0
        </span>
        <h4>Destinations</h4>
      </div>
      <div>
        <span class="counter" data-target="30">
          0
        </span>
        <h4>Activities</h4>
      </div>
      <div>
        <span class="counter" data-target="290">
          0
        </span>
        <h4>Islands</h4>
      </div>
    </section>
  );
};

export default SectionF;
