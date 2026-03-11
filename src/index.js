import "./styles.css";
import homePage from "./home";
import menuPage from "./menu";
import aboutPage from "./about";
import reviewsPage from "./reviews";

homePage();

const tabSwitching = () => {
    const buttons = document.querySelectorAll("button");
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const className = button.className;
            switch(className) {
                case "about": 
                    aboutPage();
                    break;
                case "menu": 
                    menuPage();
                    break;
                case "reviews": 
                    reviewsPage();
                    break;
                default: homePage();
            }
        });
    });
};

tabSwitching();