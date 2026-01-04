function createToaster(config) {
    return function (str) {
        let div = document.createElement("div");
        div.textContent = str;
        div.className = `bg-gray-800 text-white px-6 py-3 rounded transition-opacity duration-300 mt-1`;
        document.querySelector(".parent").appendChild(div);
        if (config.positionX !== "left" || positionY !== "top") {
            document.querySelector(".parent").classList.add("fixed");
            document.querySelector(".parent").className += `${config.positionX === "right" ? "right-5" : "left-5"} ${config.positionYX === "bottom" ? "bottom-5" : "top-5"}`;
        }
        setTimeout(() => {
            document.querySelector(".parent").removeChild(div);
        }, config.duration * 1000);
    };
}

let toaster = createToaster({
    position: "right",
    positionY: "top",
    theme: "dark",
    duration: 3
});
toaster("Download Done");
setTimeout(() => {
    toaster("Harsh accepted your request");
}, 2000);