const homePage = () => {
    const contentParent = document.querySelector("#content");
    contentParent.innerHTML = "";
    
    const section1 = document.createElement("section");
    const section1_h2 = document.createElement("h2");
    const section1_p1 = document.createElement("p");
    const section1_p2 = document.createElement("p");
    section1_h2.textContent = "Welcome";
    section1_p1.textContent = "Welcome to our small restaurant website. We serve simple and tasty food.";
    section1_p2.textContent = "You can check our menu, read about us, and see what customers say.";
    section1.append(section1_h2);
    section1.append(section1_p1);
    section1.append(section1_p2);
    contentParent.append(section1);

    const section2 = document.createElement("section");
    const section2_h2 = document.createElement("h2");
    const section2_p1 = document.createElement("p");
    const section2_p2 = document.createElement("p");
    section2_h2.textContent = "Opening Hours";
    section2_p1.textContent = "Monday - Friday: 10:00 - 20:00";
    section2_p2.textContent = "Saturday - Sunday: 12:00 - 22:00";
    section2.append(section2_h2);
    section2.append(section2_p1);
    section2.append(section2_p2);
    contentParent.append(section2);
};

export default homePage;