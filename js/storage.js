(function () {
  "use strict";

  const PREFIX = "nutrismart.";

  function get(key, defaultValue) {
    try {
      const saved = localStorage.getItem(PREFIX + key);
      return saved === null ? defaultValue : JSON.parse(saved);
    } catch (error) {
      console.warn("No se pudo leer una preferencia de NutriSmart.", error);
      return defaultValue;
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn("No se pudo guardar la información en este dispositivo.", error);
      return false;
    }
  }

  function remove(key) {
    try {
      localStorage.removeItem(PREFIX + key);
      return true;
    } catch (error) {
      console.warn("No se pudo retirar la información guardada.", error);
      return false;
    }
  }

  // Migra la única clave antigua sin borrar datos existentes.
  try {
    const oldSession = localStorage.getItem("nutrismart");
    if (oldSession !== null && localStorage.getItem(PREFIX + "session") === null) {
      localStorage.setItem(PREFIX + "session", oldSession);
    }
  } catch (error) {
    console.warn("No se pudo completar la migración local.", error);
  }

  const preferenciasPorDefecto = {
    reducirAnimaciones: false
  };

  function obtenerPreferencias() {
    return {
      ...preferenciasPorDefecto,
      ...get("preferences", {})
    };
  }

  function guardarPreferencias(preferencias) {
    return set("preferences", { ...obtenerPreferencias(), ...preferencias });
  }

  window.NutriStorage = {
    get,
    set,
    remove,
    obtenerPreferencias,
    guardarPreferencias
  };
})();
