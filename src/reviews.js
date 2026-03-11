const reviewsPage = () => {
    const contentParent = document.querySelector("#content");
    contentParent.innerHTML = "";
    
    const section1 = document.createElement("section");
    const section1_h2 = document.createElement("h2");
    const section1_p1 = document.createElement("p");
    const section1_p2 = document.createElement("p");
    const section1_p3 = document.createElement("p");
    section1_h2.textContent = "What People Say";
    section1_p1.textContent = '"Great burgers and friendly staff!"';
    section1_p2.textContent = '"Nice place to eat with friends."';
    section1_p3.textContent = '"The pizza was really good."';
    section1.append(section1_h2);
    section1.append(section1_p1);
    section1.append(section1_p2);
    section1.append(section1_p3);
    contentParent.append(section1);

    const section2 = document.createElement("section");
    const section2_h2 = document.createElement("h2");
    const section2_p1 = document.createElement("p");
    section2_h2.textContent = "Leave a Review";
    section2_p1.textContent = "We always like to hear feedback from our customers.";
    section2.append(section2_h2);
    section2.append(section2_p1);
    contentParent.append(section2);
};

export default reviewsPage;