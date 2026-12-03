function storageAvailable(type) {
  let storage;
  try {
    storage = window[type];
    const x = "__storage_test__";
    storage.setItem(x, x);
    storage.removeItem(x);
    return true;
  } catch (e) {
    return (
      e instanceof DOMException &&
      e.name === "QuotaExceededError" &&
      // acknowledge QuotaExceededError only if there's something already stored
      storage &&
      storage.length !== 0
    );
  }
}

function saveData({projects, todos}) {
    localStorage.setItem("projects", JSON.stringify(projects));
    localStorage.setItem("todos", JSON.stringify(todos));
}

function retirieveData() {
    let projects = JSON.parse(localStorage.getItem("projects"));
    let todos = JSON.parse(localStorage.getItem("todos"));

    if (!projects || !todos) console.log("Data cannot be retrieved");

    return {projects, todos};
}

function checkStorage() {
  if (localStorage.getItem("projects")) return true;
  else return false;
}

export { storageAvailable, saveData, retirieveData, checkStorage };