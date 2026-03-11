const menuPage = () => {
    const contentParent = document.querySelector("#content");
    contentParent.innerHTML = "";

    const section1 = document.createElement("section");
    const section1_h2 = document.createElement("h2");
    const section1_ul = document.createElement("ul");
    const section1_li1 = document.createElement("li");
    const section1_li2 = document.createElement("li");
    const section1_li3 = document.createElement("li");
    section1_h2.textContent = "Main Dishes";
    section1_li1.textContent = "Burger - €8";
    section1_li2.textContent = "Pizza - €10";
    section1_li3.textContent = "Pasta - €9";
    section1.append(section1_h2);
    section1_ul.append(section1_li1);
    section1_ul.append(section1_li2);
    section1_ul.append(section1_li3);
    section1.append(section1_ul);
    contentParent.append(section1);

    const section2 = document.createElement("section");
    const section2_h2 = document.createElement("h2");
    const section2_ul = document.createElement("ul");
    const section2_li1 = document.createElement("li");
    const section2_li2 = document.createElement("li");
    const section2_li3 = document.createElement("li");
    section2_h2.textContent = "Main Dishes";
    section2_li1.textContent = "Water - €2";
    section2_li2.textContent = "Soda - €3";
    section2_li3.textContent = "Coffee - €3";
    section2.append(section2_h2);
    section2_ul.append(section2_li1);
    section2_ul.append(section2_li2);
    section2_ul.append(section2_li3);
    section2.append(section2_ul);
    contentParent.append(section2);
};

export default menuPage;