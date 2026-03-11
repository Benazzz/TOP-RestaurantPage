const aboutPage = () => {
    const contentParent = document.querySelector("#content");
    contentParent.innerHTML = "";
    
    const section1 = document.createElement("section");
    const section1_h2 = document.createElement("h2");
    const section1_p1 = document.createElement("p");
    const section1_p2 = document.createElement("p");
    section1_h2.textContent = "Our Story";
    section1_p1.textContent = "Our restaurant started as a small family business.";
    section1_p2.textContent = "We wanted to create a simple place where people can enjoy good food.";
    section1.append(section1_h2);
    section1.append(section1_p1);
    section1.append(section1_p2);
    contentParent.append(section1);

    const section2 = document.createElement("section");
    const section2_h2 = document.createElement("h2");
    const section2_p1 = document.createElement("p");
    section2_h2.textContent = "Our Goal";
    section2_p1.textContent = "Our goal is to serve fresh food and make customers happy.";
    section2.append(section2_h2);
    section2.append(section2_p1);
    contentParent.append(section2);
};

export default aboutPage;