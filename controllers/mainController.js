// "Bases de datos" en memoria
const messages = [];
const pokedex = [];

// Home
const home = (req, res) => {
  res.render("home", { title: "Inicio" });
};

const about = (req, res) => {
  res.render("about", { title: "Acerca de" });
};

// Contacto
const contact = (req, res) => {
  res.render("contact");
};

const saveContact = (req, res) => {
  const { nombre, email, mensaje } = req.body;
  messages.push({ nombre, email, mensaje });
  res.redirect("/admin");
};

const admin = (req, res) => {
  res.render("admin", { messages });
};

// Pokédex
const showPokedex = (req, res) => {
  res.render("pokedex", { pokedex });
};

const savePokemon = (req, res) => {
  const { nombre, tipo, region, habilidad, nivel } = req.body;
  pokedex.push({ nombre, tipo, region, habilidad, nivel });
  res.redirect("/pokedex");
};

module.exports = {
  home,
  about,
  contact,
  saveContact,
  admin,
  showPokedex,
  savePokemon
};
