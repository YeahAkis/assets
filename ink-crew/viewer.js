const people = {
  mika: ["Original", "Cherry", "Mint"],
  rook: ["Original", "Frost", "Moss"],
  juno: ["Original", "Volt", "Ocean"],
  sumi: ["Original", "Negative", "Crimson"],
  bram: ["Original", "Harbor", "Ember"],
};
const engines = {
  Unity: (face) => `character.Face.Show("${face}");`,
  Godot: (face) => `character.face.show_expression("${face}")`,
};
const notes = {
  ink: "Brushed shadows with red and cyan fringes",
  soft: "Thinner lines, gentler shadows and pale fringes",
  comic: "Thick outlines, halftone dots and stronger color",
  noir: "Black and white, except for red",
};
const state = { person: "mika", look: 0, face: "happy", engine: "Unity", style: "ink" };
const find = (id) => document.getElementById(id);
const title = (word) => word[0].toUpperCase() + word.slice(1);

function buttons(holder, options, key) {
  holder.replaceChildren(...options.map(([value, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.dataset.value = value;
    button.addEventListener("click", () => {
      state[key] = value;
      if (key === "person") {
        state.look = 0;
        showLooks();
      }
      update();
    });
    return button;
  }));
}

function showLooks() {
  buttons(find("looks"), people[state.person].map((name, index) => [index, name]), "look");
}

function press(holder, value) {
  for (const button of holder.children) {
    button.setAttribute("aria-pressed", String((button.dataset.value ?? button.dataset.face) === String(value)));
  }
}

function setImage(image, source) {
  if (image.getAttribute("src") !== source) {
    image.src = source;
  }
}

function preload() {
  for (const button of find("faces").children) {
    new Image().src = `img/body-${state.person}-${state.look}-${button.dataset.face}.webp`;
  }
}

function update() {
  const { person, look, face, engine, style } = state;
  setImage(find("look"), `img/body-${person}-${look}-${face}.webp`);
  find("look").alt = `${title(person)}, ${face} face, in the ${people[person][look].toLowerCase()} colors`;
  for (const button of find("faces").children) {
    setImage(button.querySelector("img"), `img/face-${person}-${look}-${button.dataset.face}.webp`);
  }
  setImage(find("style"), `img/style-${style}.webp`);
  find("style").alt = `The crew in the ${title(style)} style`;
  find("note").textContent = notes[style];
  find("code").textContent = engines[engine](face);
  preload();
  press(find("people"), person);
  press(find("looks"), look);
  press(find("faces"), face);
  press(find("engines"), engine);
  press(find("styles"), style);
}

buttons(find("people"), Object.keys(people).map((name) => [name, title(name)]), "person");
buttons(find("engines"), Object.keys(engines).map((name) => [name, name]), "engine");
buttons(find("styles"), ["ink", "soft", "comic", "noir"].map((name) => [name, title(name)]), "style");
showLooks();
for (const button of find("faces").children) {
  button.addEventListener("click", () => {
    state.face = button.dataset.face;
    update();
  });
}
update();
