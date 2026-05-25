export function renderMenu() {
  return `
    <section class="menu-section reveal" id="menu">
      <h2 class="reveal">Usthad's Special Menu</h2>
      <div class="menu-categories">
        <div class="menu-category reveal">
          <img src="/menu_biryani.png" alt="Authentic Biryanis" class="menu-image" />
          <h3>Authentic Biryanis</h3>
          <div class="menu-item"><span>Thalassery Chicken Biryani</span></div>
          <div class="menu-item"><span>Malabar Mutton Biryani</span></div>
          <div class="menu-item"><span>Usthad Special Beef Biryani</span></div>
          <div class="menu-item"><span>Prawns Dum Biryani</span></div>
        </div>
        
        <div class="menu-category reveal">
          <img src="/menu_classics.png" alt="Kerala Classics" class="menu-image" />
          <h3>Kerala Classics</h3>
          <div class="menu-item"><span>Kerala Parotta & Beef Roast</span></div>
          <div class="menu-item"><span>Appam & Chicken Stew</span></div>
          <div class="menu-item"><span>Puttu & Kadala Curry</span></div>
        </div>

        <div class="menu-category reveal">
          <img src="/menu_seafood.png" alt="Seafood Delicacies" class="menu-image" />
          <h3>Seafood Delicacies</h3>
          <div class="menu-item"><span>Karimeen Pollichathu</span></div>
          <div class="menu-item"><span>Malabar Fish Curry</span></div>
          <div class="menu-item"><span>Nethili Fry</span></div>
        </div>

        <div class="menu-category reveal">
          <img src="/menu_starters.png" alt="Tandoor & Starters" class="menu-image" />
          <h3>Tandoor & Starters</h3>
          <div class="menu-item"><span>Chicken 65 (Kerala Style)</span></div>
          <div class="menu-item"><span>Mutton Ghee Roast</span></div>
        </div>
      </div>
    </section>
  `;
}
