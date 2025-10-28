async function loadJsonFile(filePath) {
    try {
        const response = await fetch(filePath);
        if (!response.ok) {
            return
        }
        const data = await response.json();
        let _screen = document.getElementById("screen");
        if (_screen) {
            _screen.innerHTML = `<embed src="${data.reference}" style="min-height: 720; min-width: 1280; width: 100%; height: 100%;" />`
        }
    } catch (error) {
        //no catches
    }
}
loadJsonFile('info.json');